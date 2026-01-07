# Sapiens Energía - Registro de Autoconsumo Inteligente ⚡🌱

Esta aplicación es una plataforma digital diseñada para **Sapiens Energía** que simplifica el proceso de adhesión de nuevos socios a comunidades energéticas.

## 🚀 Solución al Error de Despliegue (IMPORTANTE)

Si Netlify sigue mostrando el error `remix: command not found`, es porque la configuración manual en su panel (UI) tiene prioridad sobre los archivos del repositorio. **Sigue estos 3 pasos exactos:**

1. **Accede a Netlify**: Ve a tu sitio > **Site configuration** > **Build & deploy** > **Continuous Deployment**.
2. **Edita los "Build settings"**:
   - **Build command**: Cámbialo a `npm run build`
   - **Publish directory**: Cámbialo a `.` (solo un punto)
3. **Limpia la Caché**: Ve a la pestaña **Deploys**, haz clic en el botón **Trigger deploy** y selecciona **Clear cache and deploy site**.

## ✨ Características

- **Escaneo con IA (Gemini Flash)**: Extracción automática de facturas y DNI.
- **Privacidad**: Procesamiento local y almacenamiento seguro.
- **Gestión**: Panel administrativo para exportación de datos en CSV.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.