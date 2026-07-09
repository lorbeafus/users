# Plataforma de Eventos - Users Backend

Este proyecto es una API REST estructurada por capas con Express y Mongoose enfocada en la gestión de usuarios, registro seguro y autenticación. El diseño de la arquitectura inicial está preparado para ser escalable e integrar nuevos servicios en el futuro.

## 🚀 Temática elegida
**Gestión Segura de Usuarios:** Sistema diseñado para manejar el registro de usuarios, validación rigurosa de datos, almacenamiento seguro de contraseñas (bcrypt) y manejo de roles.

## 🛠️ Tecnologías utilizadas

* **Node.js** (v24+)
* **Express** (Framework de servidor web)
* **MongoDB & Mongoose** (Base de datos NoSQL y modelado de datos)
* **Dotenv** (Configuración a través de variables de entorno)
* **ES Modules (ESM)** (Uso de `import` / `export`)

## 📁 Estructura de carpetas por capas

El proyecto sigue una organización limpia por capas:

```text
USERS/
├── src/
│   ├── config/          # Configuración del entorno (env.js)
│   ├── routes/          # Enrutadores de Express (routers)
│   ├── controllers/     # Controladores encargados de la lógica de presentación/HTTP
│   ├── services/        # Capa de lógica de negocio (vacía inicialmente)
│   ├── repositories/    # Capa de repositorios para abstracción de datos (vacía inicialmente)
│   ├── dao/             # Acceso directo a base de datos (Data Access Objects) (vacío inicialmente)
│   ├── models/          # Modelos de Mongoose (User, Event)
│   ├── middlewares/     # Middlewares intermedios de Express (vacío inicialmente)
│   ├── utils/           # Utilidades y funciones auxiliares (vacío inicialmente)
│   ├── app.js           # Configuración base de Express (middlewares y enrutamiento)
│   └── server.js        # Punto de arranque del servidor (app.listen y connectDB)
├── database.js          # Función de conexión a la base de datos MongoDB
├── .env                 # Variables de entorno locales (ignoradas por Git)
├── .env.example         # Plantilla base para variables de entorno
├── .gitignore           # Archivo para excluir node_modules y .env de Git
├── package.json         # Configuración del proyecto y dependencias
└── README.md            # Documentación del proyecto
```

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/lorbeafus/users.git
cd USERS
```

### 2. Instalar las dependencias
```bash
npm install
```

### 3. Configuración de Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:
```env
PORT=3000
NODE_ENV=development
MONGO_URL=mongodb://localhost:27017/users
JWT_SECRET=tu_secreto_para_jwt
```

## ⚡ Ejecución del Servidor

* **Modo Producción:**
  ```bash
  npm run start
  ```

* **Modo Desarrollo (con auto-recarga al guardar archivos):**
  ```bash
  npm run dev
  ```

## 🔌 Rutas Disponibles (Endpoints)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/api/health` | Comprobación de estado y salud del servidor |
| **GET** | `/api/events` | Listar todos los eventos (devuelve lista vacía inicialmente) |
| **GET** | `/api/sessions` | Estructura base para autenticación y sesiones |
| **POST** | `/api/sessions/register` | Registro seguro de usuarios con bcrypt |
| **GET** | `/api/user` | Estructura inicial para usuarios |

## 🧪 Cómo probar el endpoint de Registro

Para registrar un usuario de forma segura, realiza una petición `POST` al endpoint `/api/sessions/register`.

### Campos esperados en el Body (JSON)

```json
{
  "first_name": "Juan",
  "last_name": "Perez",
  "email": "juan.perez@example.com",
  "password": "mypassword123"
}
```

- **first_name**, **last_name**, **email**, **password** son obligatorios.
- El **email** debe tener un formato válido.
- La **password** debe tener al menos 6 caracteres.
- El **role** se asigna por defecto a `user` y no puede manipularse desde la petición pública.

### Respuestas esperadas

- **201 Created**: Si el registro es exitoso. La respuesta incluirá los datos del usuario, pero **NO** incluirá la contraseña (ni en texto plano ni hasheada).
- **400 Bad Request**: Si faltan campos, el formato del email es inválido, la contraseña es demasiado corta, o el email ya se encuentra registrado.

Puedes probar este endpoint utilizando herramientas como Postman, Thunder Client o cURL.
