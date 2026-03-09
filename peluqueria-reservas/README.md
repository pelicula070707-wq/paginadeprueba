# 🎩 Barbería Elegance - Sistema de Reservas Online

Sistema completo de reservas online para peluquería/barbería con diseño moderno, elegante y profesional. Incluye frontend responsive, backend con Node.js/Express y envío automático de correos de confirmación.

![Barbería Elegance](https://img.shields.io/badge/Barbería-Elegance-gold)
![Node.js](https://img.shields.io/badge/Node.js-14+-green)
![Express](https://img.shields.io/badge/Express-4.x-blue)

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz elegante con colores típicos de barbería (negro, dorado, blanco)
- 📱 **Responsive**: Se adapta perfectamente a celulares, tablets y computadoras
- 📅 **Sistema de Reservas**: Formulario completo con validación en tiempo real
- 📧 **Correos Automáticos**: Confirmación por email con diseño profesional
- 🔒 **Validación de Datos**: Validación completa del formulario
- 📊 **Panel de Administración**: API para ver todas las reservas

## 📁 Estructura del Proyecto

```
peluqueria-reservas/
├── public/
│   └── index.html          # Página principal (frontend)
├── css/
│   └── style.css           # Estilos CSS
├── js/
│   └── main.js             # JavaScript del frontend
├── server.js               # Servidor backend (Node.js/Express)
├── package.json            # Dependencias del proyecto
├── .env.example            # Ejemplo de configuración
├── .gitignore              # Archivos ignorados por Git
└── README.md               # Este archivo
```

## 🚀 Instalación

### Requisitos Previos

- **Node.js** versión 14 o superior ([Descargar aquí](https://nodejs.org/))
- **Cuenta de correo electrónico** (Gmail, Outlook, Yahoo, etc.)

### Paso 1: Descargar el Proyecto

Descarga y extrae el proyecto en la carpeta que prefieras.

### Paso 2: Instalar Dependencias

Abre una terminal (símbolo del sistema) en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Esto instalará todas las dependencias necesarias:
- Express (servidor web)
- Nodemailer (envío de correos)
- CORS (seguridad)
- dotenv (variables de entorno)
- body-parser (procesamiento de datos)

### Paso 3: Configurar Variables de Entorno

1. Copia el archivo `.env.example` y renómbralo como `.env`:

```bash
# En Windows:
copy .env.example .env

# En Mac/Linux:
cp .env.example .env
```

2. Edita el archivo `.env` con tus datos:

```env
PORT=3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-correo@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

## 📧 Configuración del Correo SMTP

### Opción A: Gmail (Recomendado)

1. **Habilitar verificación en 2 pasos** en tu cuenta de Google:
   - Ve a [myaccount.google.com/security](https://myaccount.google.com/security)
   - Activa "Verificación en dos pasos"

2. **Generar Contraseña de Aplicación**:
   - Ve a [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Selecciona "Correo" como aplicación
   - Selecciona "Otro (nombre personalizado)" y escribe "Barbería Elegance"
   - Copia la contraseña generada (16 caracteres sin espacios)

3. **Configurar el archivo .env**:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=tu-correo@gmail.com
   SMTP_PASS=abcd efgh ijkl mnop  # La contraseña de aplicación
   ```

### Opción B: Outlook/Hotmail

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=tu-correo@outlook.com
SMTP_PASS=tu-contraseña
```

### Opción C: Yahoo Mail

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=tu-correo@yahoo.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

## ▶️ Ejecutar el Servidor

### Modo Normal

```bash
npm start
```

### Modo Desarrollo (con reinicio automático)

```bash
npm run dev
```

Verás un mensaje como este:

```
╔════════════════════════════════════════════════════════════╗
║           🎩 BARBERÍA ELEGANCE - SERVIDOR 🎩               ║
╠════════════════════════════════════════════════════════════╣
║  🌐 Servidor corriendo en: http://localhost:3000           ║
╚════════════════════════════════════════════════════════════╝
```

## 🌐 Acceder a la Aplicación

Una vez que el servidor esté corriendo, abre tu navegador y ve a:

```
http://localhost:3000
```

## 📋 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Página principal de la peluquería |
| POST | `/api/reservar` | Crear una nueva reserva |
| GET | `/api/reservas` | Ver todas las reservas (JSON) |
| GET | `/api/reservas/:numero` | Ver una reserva específica |
| GET | `/api/health` | Verificar estado del servidor |

### Ejemplo: Crear una Reserva

```bash
curl -X POST http://localhost:3000/api/reservar \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "telefono": "+56 9 1234 5678",
    "servicio": "Corte de Cabello",
    "barbero": "Carlos Rodríguez",
    "fecha": "2024-03-15",
    "hora": "14:00",
    "comentarios": "Primera visita"
  }'
```

## 🎨 Personalización

### Cambiar el Nombre de la Peluquería

1. Edita `public/index.html`:
   - Busca "Barbería Elegance" y reemplázalo con tu nombre

2. Edita `server.js`:
   - Busca "Barbería Elegance" en el correo electrónico y actualízalo

### Cambiar Colores

Edita `css/style.css` y modifica las variables CSS al inicio:

```css
:root {
    --color-primary: #0a0a0a;    /* Negro principal */
    --color-secondary: #1a1a1a;  /* Negro secundario */
    --color-accent: #d4af37;     /* Dorado (cambia este) */
    --color-white: #ffffff;
    --color-gray-light: #f5f5f5;
}
```

### Cambiar Servicios y Precios

Edita `public/index.html` y modifica la sección de servicios:

```html
<div class="servicio-card">
    <h3>Tu Servicio</h3>
    <p>Descripción del servicio</p>
    <span class="servicio-precio">Desde $XX.XXX</span>
</div>
```

También actualiza el `<select>` del formulario de reservas.

### Cambiar Barberos

Edita `public/index.html` y modifica:

1. La sección de equipo (cards de barberos)
2. El `<select>` de barberos en el formulario

## 🔧 Solución de Problemas

### Error: "Cannot find module"

```bash
# Reinstala las dependencias
rm -rf node_modules
npm install
```

### Error: "Error al enviar correo"

1. Verifica que las credenciales SMTP sean correctas
2. Para Gmail, asegúrate de usar una "Contraseña de aplicación"
3. Verifica que la verificación en 2 pasos esté activada
4. Revisa el archivo `.env` esté en la carpeta raíz

### Error: "EACCES permission denied"

En Mac/Linux, usa `sudo` solo si es necesario:

```bash
sudo npm install
```

### El servidor no inicia

1. Verifica que Node.js esté instalado:
   ```bash
   node --version
   ```

2. Verifica que el puerto 3000 no esté en uso:
   ```bash
   # En Windows:
   netstat -ano | findstr :3000
   
   # En Mac/Linux:
   lsof -i :3000
   ```

3. Cambia el puerto en el archivo `.env`:
   ```env
   PORT=3001
   ```

## 📱 Vista Previa en Móvil

Para probar en tu celular:

1. Asegúrate que tu computadora y celular estén en la misma red WiFi

2. Encuentra tu IP local:
   ```bash
   # Windows:
   ipconfig
   
   # Mac/Linux:
   ifconfig
   ```

3. En tu celular, accede a:
   ```
   http://TU_IP:3000
   ```

## 🚀 Despliegue en Producción

### Opción 1: Railway.app (Gratis)

1. Crea cuenta en [railway.app](https://railway.app)
2. Sube tu código a GitHub
3. Conecta Railway con tu repositorio
4. Configura las variables de entorno en Railway
5. ¡Listo! Obtendrás una URL pública

### Opción 2: Render.com (Gratis)

1. Crea cuenta en [render.com](https://render.com)
2. Crea un nuevo "Web Service"
3. Conecta tu repositorio de GitHub
4. Configura:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Agrega variables de entorno
6. ¡Despliega!

### Opción 3: VPS (DigitalOcean, Linode, etc.)

1. Compra un VPS con Ubuntu
2. Instala Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. Clona tu repositorio
4. Instala dependencias: `npm install`
5. Configura variables de entorno
6. Usa PM2 para mantener el servidor activo:
   ```bash
   npm install -g pm2
   pm2 start server.js
   ```

## 📄 Licencia

Este proyecto es de uso libre. Puedes modificarlo y usarlo para tu negocio.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la sección de **Solución de Problemas** arriba
2. Verifica que todos los pasos de instalación se completaron
3. Revisa los logs del servidor para ver errores específicos

---

**¡Listo para usar!** 🎉

Con este sistema tus clientes podrán reservar citas fácilmente y recibirán confirmación por correo automáticamente.
