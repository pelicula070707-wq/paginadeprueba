# Peluqueria - Sistema de Reservas Online

Sistema completo de reservas para peluqueria/barberia con Node.js, Express y Nodemailer. Listo para desplegar en Render.

## Caracteristicas

- Reservas online con formulario completo
- Envio automatico de correos de confirmacion
- Diseño responsive moderno
- Listo para desplegar en Render

## Instalacion Local

```bash
npm install
npm start
```

Abrir: http://localhost:3000

## Configuracion del Correo (Gmail)

1. Activa verificacion en 2 pasos en tu cuenta Google
2. Ve a https://myaccount.google.com/apppasswords
3. Genera una "Contraseña de aplicacion" para Correo
4. Configura el archivo `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-correo@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

## Despliegue en Render

1. Sube el codigo a GitHub
2. En Render crea un "Web Service"
3. Conecta tu repositorio
4. Configura:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Agrega las variables de entorno (SMTP)
6. Despliega

## API Endpoints

| Metodo | Endpoint | Descripcion |
|--------|----------|-------------|
| GET | `/` | Pagina principal |
| POST | `/api/reservar` | Crear reserva |
| GET | `/api/reservas` | Ver todas las reservas |
| GET | `/api/health` | Verificar estado |
