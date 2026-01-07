
export interface UserData {
  nombre: string;
  apellidos: string;
  direccion: string;
  dni: string;
  cups: string;
  iban: string;
  potenciaNecesaria: string;
}

export interface Registration extends UserData {
  id: string;
  fecha: string;
}

export interface ExtractionResult {
  nombre?: string;
  apellidos?: string;
  direccion?: string;
  dni?: string;
  cups?: string;
  iban?: string;
}

export type Step = 'welcome' | 'upload' | 'processing' | 'review' | 'success' | 'admin';

export interface FileState {
  factura: string | null;
  dniFront: string | null;
  dniBack: string | null;
}
