
# Sapiens Energía - Registro de Autoconsumo Inteligente ⚡🌱

Esta aplicación es una plataforma digital diseñada para **Sapiens Energía** que simplifica el proceso de adhesión de nuevos socios a comunidades energéticas de autoconsumo colectivo.

## ✨ Características Principales

- **Escaneo con IA (Gemini Flash)**: Extrae automáticamente datos de facturas eléctricas y DNI.
- **Validación en Tiempo Real**: Los usuarios confirman los datos extraídos antes de enviarlos.
- **Base de Datos Local**: Almacenamiento persistente en el navegador utilizando `localStorage`.
- **Panel de Gestión (Admin)**: Visualización de registros y exportación a formato CSV.
- **Diseño Premium**: Interfaz moderna, responsive y optimizada para dispositivos móviles.

## 🚀 Despliegue en Netlify (Corregir error "Remix")

Si Netlify falla con el error `remix: command not found`, sigue estos pasos:

1. Ve al panel de tu sitio en **Netlify**.
2. Entra en **Site configuration** > **Build & deploy** > **Continuous Deployment**.
3. En la sección **Build settings**, haz clic en **Edit settings**.
4. Asegúrate de que los campos estén así:
   - **Build command**: `npm run build` (o déjalo vacío).
   - **Publish directory**: `.` (un punto, que significa la raíz).
5. Ve a **Environment variables** y asegúrate de que tienes tu `API_KEY`.
6. Pulsa en **Deploys** > **Trigger deploy** > **Clear cache and deploy site**.

## 🛠️ Desarrollo Local

1. Clona el repositorio.
2. Abre el archivo `index.html` con un servidor local (Live Server).

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
