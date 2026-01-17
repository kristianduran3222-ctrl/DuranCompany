# 🎨 Duran Company - Portafolio 3D Interactivo con Panel Admin

Portafolio profesional 3D interactivo con un panel de administración seguro para gestionar proyectos. Incluye autenticación JWT, CRUD de proyectos y galería de imágenes.

## ✨ Características Principales

### 👥 Para Visitantes
- ✅ Visualización de proyectos con animaciones 3D
- ✅ Galería interactiva de imágenes por proyecto
- ✅ Detalles completos de cada proyecto
- ✅ Tecnologías utilizadas listadas
- ✅ Diseño responsivo y moderno
- ✅ Animaciones suaves y efectos parallax

### 🔐 Panel de Administrador
- ✅ **Autenticación JWT** - Solo administrador autorizado
- ✅ **Crear Proyectos** - Formulario completo para nuevos proyectos
- ✅ **Editar Proyectos** - Modificar detalles de proyectos existentes
- ✅ **Eliminar Proyectos** - Remover proyectos de la plataforma
- ✅ **Galería de Imágenes** - Soporte para múltiples imágenes por proyecto
- ✅ **Almacenamiento Persistente** - Los datos se guardan en el servidor

### 🛠️ Tecnologías

**Frontend:**
- HTML5
- CSS3 (diseño responsivo)
- JavaScript (ES6+)
- Three.js (animaciones 3D)

**Backend:**
- Node.js
- Express.js
- JWT (autenticación)
- JSON (almacenamiento)

## 🚀 Inicio Rápido

### 1. Instalación
```bash
npm install
```

### 2. Iniciar el Servidor
```bash
npm start
```

### 3. Abrir en el Navegador
```
http://localhost:3000
```

### 4. Acceder al Panel Admin
- Botón "Admin" en la navegación
- **Email:** `admin@durancompany.com`
- **Contraseña:** `Admin123!Duran`

⚠️ **Nota:** Cambia estas credenciales en el archivo `.env` antes de desplegar a producción.

## 📁 Estructura del Proyecto

```
DuranCompany/
├── server/
│   └── server.js              # API Rest con Express
├── data/
│   └── projects.json          # Almacenamiento de proyectos
├── index.html                 # Página principal
├── styles.css                 # Estilos y animaciones
├── script.js                  # Lógica del cliente
├── package.json               # Dependencias del proyecto
├── .env                       # Variables de entorno
├── .gitignore                # Archivos a ignorar en Git
├── Procfile                  # Configuración para Heroku
├── app.json                  # Metadata de la aplicación
├── INSTALLATION.md           # Guía de instalación y despliegue
├── CHANGELOG.md              # Registro de cambios
└── README.md                 # Este archivo
```

## 🔌 API Endpoints

### Autenticación
```
POST /api/auth/login
  Body: { email, password }
  Response: { token, user }

POST /api/auth/verify
  Headers: { Authorization: "Bearer token" }
  Response: { valid, user }
```

### Proyectos
```
GET    /api/projects            # Obtener todos
GET    /api/projects/:id        # Obtener uno específico
POST   /api/projects            # Crear (requiere auth)
PUT    /api/projects/:id        # Editar (requiere auth)
DELETE /api/projects/:id        # Eliminar (requiere auth)
```

## 📖 Cómo Usar el Panel Admin

### Crear Proyecto
1. Haz clic en "Admin"
2. Ingresa credenciales
3. Completa el formulario con los detalles del proyecto
4. Haz clic en "Crear Proyecto"

### Editar Proyecto
1. En "Proyectos Publicados", haz clic en "✏️ Editar"
2. Modifica los campos deseados
3. Haz clic en "Actualizar Proyecto"

### Eliminar Proyecto
1. En "Proyectos Publicados", haz clic en "🗑️ Eliminar"
2. Confirma la eliminación

## 🌐 Despliegue

### Heroku
```bash
heroku login
heroku create nombre-de-tu-app
git push heroku main
```

### Vercel
```bash
npm install -g vercel
vercel
```

### Railway, Render, DigitalOcean
Todos ofrecen hosting gratuito para aplicaciones Node.js. Ver [INSTALLATION.md](./INSTALLATION.md) para más detalles.

## 🔒 Seguridad

- **Contraseñas:** Cambia las credenciales en `.env` en producción
- **JWT Secret:** Genera una clave segura antes de desplegar
- **CORS:** Configurado para el dominio especificado
- **Tokens:** Expiran en 24 horas

## 📊 Datos de Proyecto

Cada proyecto tiene la siguiente estructura:

```javascript
{
  id: 1,
  title: "Nombre del proyecto",
  description: "Descripción detallada",
  icon: "🎨",
  status: "completado" | "en-proceso",
  images: ["url1", "url2", "url3"],
  techs: ["Tech1", "Tech2", "Tech3"],
  createdAt: "2026-01-17T10:00:00Z",
  updatedAt: "2026-01-17T10:00:00Z"
}
```

## 🐛 Troubleshooting

### Error: "Cannot find module"
```bash
npm install
```

### Puerto 3000 en uso
```bash
# Cambia el puerto en .env
PORT=3001
```

### Token expirado
- Logout y login nuevamente
- O limpia localStorage: `localStorage.clear()`

## 🎯 Próximas Mejoras

- [ ] Base de datos PostgreSQL
- [ ] Carga de archivos (imágenes)
- [ ] Exportar proyectos como PDF
- [ ] Sistema de comentarios
- [ ] Analytics y estadísticas
- [ ] Email de notificación

## 📝 Variables de Entorno

```env
PORT=3000                          # Puerto del servidor
JWT_SECRET=clave_super_segura      # Clave para JWT
ADMIN_EMAIL=admin@example.com      # Email del admin
ADMIN_PASSWORD=contrasena_segura   # Contraseña (cambia en prod)
NODE_ENV=development              # development | production
FRONTEND_URL=http://localhost:3000 # URL del frontend
```

## 📞 Contacto

Para consultas, contacta a **Duran Company**.

---

<div align="center">

**Duran Company © 2026**

Portafolio 3D Interactivo Profesional

[🌐 Sitio Web](#) | [📧 Contacto](#) | [📱 Instagram](#)

</div>
