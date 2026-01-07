# Sapiens Energía - Registro de Autoconsumo Inteligente ⚡🌱

Esta aplicación es una plataforma digital diseñada para **Sapiens Energía** que simplifica el proceso de adhesión de nuevos socios a comunidades energéticas de autoconsumo colectivo.

## ✨ Características Principales

- **Escaneo con IA (Gemini Flash)**: Extrae automáticamente datos de facturas eléctricas y DNI.
- **Validación en Tiempo Real**: Los usuarios confirman los datos extraídos antes de enviarlos.
- **Base de Datos Local**: Almacenamiento persistente en el navegador utilizando `localStorage`.
- **Panel de Gestión (Admin)**: Visualización de registros y exportación a formato CSV.
- **Diseño Premium**: Interfaz moderna, responsive y optimizada para dispositivos móviles (captura de fotos directa).

## 🚀 Despliegue Rápido (Netlify)

1. Sube este código a tu repositorio de GitHub.
2. Conecta el repositorio en [Netlify](https://www.netlify.com/).
3. **IMPORTANTE**: Configura la variable de entorno:
   - Ve a `Site Settings` > `Environment variables`.
   - Añade `API_KEY`: Tu clave de Google Gemini API (consíguela en [Google AI Studio](https://aistudio.google.com/)).

## 🛠️ Desarrollo Local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/sapiens-registro.git
   ```
2. Abre el archivo `index.html` en un servidor local (puedes usar la extensión "Live Server" de VS Code).
3. Asegúrate de tener una conexión a internet para cargar las dependencias vía ESM.sh.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
