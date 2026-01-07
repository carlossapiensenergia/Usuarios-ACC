
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractionResult } from "../types";

// Inicialización siguiendo estrictamente las guías
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getMimeType = (base64: string): string => {
  const match = base64.match(/^data:(.*);base64,/);
  return match ? match[1] : "image/jpeg";
};

const getBase64Data = (base64: string): string => {
  return base64.split(',')[1] || base64;
};

export const extractDataFromDocuments = async (
  facturaBase64: string | null,
  dniFrontBase64: string | null,
  dniBackBase64: string | null
): Promise<ExtractionResult> => {
  const parts: any[] = [
    { text: "Analiza estas imágenes de una factura eléctrica y un DNI español. Extrae la siguiente información del titular y devuélvela estrictamente en formato JSON: nombre, apellidos, dirección completa, número de DNI (o NIE), código CUPS de la factura (empieza por ES...) y número de cuenta IBAN si aparece. Si no encuentras algún dato, deja el campo vacío." }
  ];

  if (facturaBase64) {
    parts.push({
      inlineData: { mimeType: getMimeType(facturaBase64), data: getBase64Data(facturaBase64) }
    });
  }
  if (dniFrontBase64) {
    parts.push({
      inlineData: { mimeType: getMimeType(dniFrontBase64), data: getBase64Data(dniFrontBase64) }
    });
  }
  if (dniBackBase64) {
    parts.push({
      inlineData: { mimeType: getMimeType(dniBackBase64), data: getBase64Data(dniBackBase64) }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nombre: { type: Type.STRING },
            apellidos: { type: Type.STRING },
            direccion: { type: Type.STRING },
            dni: { type: Type.STRING },
            cups: { type: Type.STRING },
            iban: { type: Type.STRING },
          },
        },
      },
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as ExtractionResult;
    }
  } catch (error) {
    console.error("Error detallado en la extracción:", error);
    throw error;
  }

  return {};
};
