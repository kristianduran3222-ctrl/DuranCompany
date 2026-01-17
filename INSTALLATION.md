# 🚀 Guía de Instalación y Despliegue - Duran Company Portfolio

## Requisitos Previos

- **Node.js** (v14 o superior) - [Descargar](https://nodejs.org/)
- **npm** (viene con Node.js)
- Un navegador moderno

## 📦 Instalación Local

### 1. Instalar Dependencias

```bash
cd DuranCompany
npm install
```

### 2. Configurar Variables de Entorno

El archivo `.env` ya está configurado con valores por defecto:

```env
PORT=3000
JWT_SECRET=tu_clave_secreta_muy_segura_cambiar_en_produccion_2024
ADMIN_EMAIL=admin@durancompany.com
ADMIN_PASSWORD=Admin123!Duran
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**⚠️ En Producción:** Cambia estos valores por credenciales seguras.

### 3. Iniciar el Servidor

```bash
npm start
```

o para desarrollo con auto-reload:

```bash
npm run dev
```

### 4. Acceder a la Aplicación

Abre tu navegador en: `http://localhost:3000`

## 🔐 Acceder al Panel Admin

1. Haz clic en el botón **"Admin"** en la navegación
2. Ingresa las credenciales:
   - **Correo:** `admin@durancompany.com`
   - **Contraseña:** `Admin123!Duran`
3. ¡Listo! Ya puedes crear, editar y eliminar proyectos

## 🌐 Despliegue en Hosting

### Opción 1: Heroku (Gratis)

1. **Instala Heroku CLI:** [Descargar](https://devcenter.heroku.com/articles/heroku-cli)

2. **Crea una cuenta** en [heroku.com](https://www.heroku.com/)

3. **Despliega el proyecto:**
```bash
heroku login
heroku create tu-nombre-app
git push heroku main
```

4. **Abre tu app:**
```bash
heroku open
```

### Opción 2: Vercel

1. **Instala Vercel CLI:**
```bash
npm install -g vercel
```

2. **Despliega:**
```bash
vercel
```

### Opción 3: Railway, Render, o DigitalOcean

Todos ofrecen opciones gratuitas o de bajo costo. Busca "Node.js deployment" en cualquiera de ellas.

## 📝 Configuración para Producción

Antes de desplegar a producción:

### 1. Cambiar Credenciales

Edita `.env`:
```env
ADMIN_EMAIL=tu-email@tudominio.com
ADMIN_PASSWORD=UnaContraseñaMuySegura123!Fuerte
JWT_SECRET=GeneraUnaClaveAleatoriaMuyLargaySegura
NODE_ENV=production
FRONTEND_URL=https://tu-sitio.com
```

### 2. Generar Contraseña Segura

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Variables de Entorno en el Servidor

Si usas Heroku, Railway, Render, etc., configura las variables en su dashboard:
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `JWT_SECRET`

### 4. Base de Datos Persistente

Por defecto, los proyectos se guardan en `data/projects.json`. Para hosting con sistemas de archivos efímeros:

- Considera usar una base de datos como MongoDB, PostgreSQL, o Supabase
- Modifica `server/server.js` para conectarse a la BD

## 🐳 Despliegue con Docker

Si prefieres usar Docker:

1. **Crea `Dockerfile`:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

2. **Construye la imagen:**
```bash
docker build -t duran-company .
```

3. **Ejecuta el contenedor:**
```bash
docker run -p 3000:3000 -e ADMIN_EMAIL=admin@example.com duran-company
```

## 📱 Estructura del Proyecto

```
DuranCompany/
├── server/
│   └── server.js          # Backend con Express
├── data/
│   └── projects.json      # Almacenamiento de proyectos
├── index.html             # Frontend principal
├── styles.css             # Estilos
├── script.js              # JavaScript fronten + API calls
├── package.json           # Dependencias
├── .env                   # Variables de entorno
└── README.md              # Este archivo
```

## 🔄 Flujo de Funcionamiento

```
Usuario visita sitio
    ↓
Carga de proyectos desde API
    ↓
Usuario puede ver proyectos
    ↓
Usuario hace clic en "Admin"
    ↓
Login Modal aparece
    ↓
Ingresa credenciales
    ↓
API valida token JWT
    ↓
Panel Admin abierto
    ↓
Puede CRUD proyectos
    ↓
Cambios se guardan en data/projects.json
```

## 🔐 Seguridad

- **JWT Tokens:** Expiran en 24 horas
- **CORS:** Solo acepta solicitudes del dominio configurado
- **Autenticación:** Requerida para crear, editar, eliminar
- **Validación:** Datos validados en servidor

## 🐛 Troubleshooting

### "Error: Cannot find module 'express'"
```bash
npm install
```

### "Port 3000 is already in use"
```bash
# Windows
lsof -i :3000
kill -9 <PID>

# macOS/Linux
sudo lsof -i :3000
kill -9 <PID>
```

### "API connection refused"
- Asegúrate que el servidor está corriendo (`npm start`)
- Verifica que `API_URL` en `script.js` es correcta

### "Token inválido o expirado"
- Limpia localStorage: `localStorage.clear()`
- Recarga la página
- Intenta login nuevamente

## 🎯 Mantenimiento

### Respaldar Datos
```bash
# Copia la carpeta data/
cp -r data/ data-backup-$(date +%Y-%m-%d)
```

### Actualizar Dependencias
```bash
npm update
```

### Monitorear Servidor
```bash
# Instala PM2 para monitoreo en producción
npm install -g pm2
pm2 start server/server.js
pm2 monit
```

## 📞 Contacto y Soporte

Para actualizaciones o soporte, contacta a Duran Company.

---

**Duran Company © 2026** - Portafolio 3D Interactivo con Panel Admin
