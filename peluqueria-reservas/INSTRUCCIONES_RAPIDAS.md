# 🚀 Instrucciones Rápidas - Barbería Elegance

## ⚡ Inicio Rápido (3 Pasos)

### 1️⃣ Instalar Dependencias
```bash
npm install
```

### 2️⃣ Configurar Correo
1. Copia `.env.example` a `.env`
2. Edita `.env` con tus datos de correo

**Para Gmail:**
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-correo@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

> 🔑 **Obtener contraseña de aplicación Gmail:**
> 1. Ve a [google.com/apppasswords](https://myaccount.google.com/apppasswords)
> 2. Genera una contraseña para "Correo"
> 3. Copia los 16 caracteres (sin espacios)

### 3️⃣ Iniciar Servidor
```bash
npm start
```

🌐 Abre tu navegador en: **http://localhost:3000**

---

## 📋 Comandos Útiles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Iniciar servidor |
| `npm run dev` | Iniciar con reinicio automático |
| `npm install` | Instalar dependencias |

---

## 🔧 Configuración de Correo por Proveedor

### Gmail
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-correo@gmail.com
SMTP_PASS=contraseña-de-aplicacion
```

### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=tu-correo@outlook.com
SMTP_PASS=tu-contraseña
```

### Yahoo
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=tu-correo@yahoo.com
SMTP_PASS=contraseña-de-aplicacion
```

---

## 🎨 Personalización Rápida

### Cambiar Nombre
- Edita `public/index.html` → Busca "Barbería Elegance"
- Edita `server.js` → Busca en el template de correo

### Cambiar Colores
- Edita `css/style.css` → Variables al inicio del archivo

### Cambiar Servicios
- Edita `public/index.html` → Sección "Servicios"
- Actualiza también el `<select>` del formulario

### Cambiar Barberos
- Edita `public/index.html` → Sección "Equipo" y formulario

---

## 📁 Estructura de Archivos

```
peluqueria-reservas/
├── public/index.html     ← Página principal
├── css/style.css         ← Estilos
├── js/main.js            ← JavaScript
├── server.js             ← Servidor backend
├── package.json          ← Dependencias
├── .env                  ← Configuración (tú lo creas)
└── README.md             ← Documentación completa
```

---

## ❓ Solución Rápida de Problemas

### "Cannot find module"
```bash
npm install
```

### Error al enviar correos
1. Verifica `.env` esté configurado
2. Para Gmail: usa "Contraseña de aplicación" (no tu contraseña normal)
3. Activa verificación en 2 pasos en tu cuenta Google

### Puerto ocupado
Cambia en `.env`:
```env
PORT=3001
```

---

## 📞 ¿Necesitas más ayuda?

Lee el archivo **README.md** para documentación completa.

**¡Listo para usar!** 🎉
