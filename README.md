# 🚀 TechLab Final Project — API REST de Productos
### Node.js + Express + Cloud Firestore + JWT

## 📌 Descripción del proyecto

Este proyecto consiste en el desarrollo de una **API REST** para gestionar el catálogo de productos de TechLab, utilizando Node.js y Express como tecnologías principales.

La API permite consultar, crear y eliminar productos, almacenando la información en **Cloud Firestore**. Además, incorpora un sistema de autenticación mediante **JWT (JSON Web Tokens)** para proteger las operaciones que modifican los datos.

El proyecto está organizado mediante una **arquitectura en capas**, separando responsabilidades para facilitar el mantenimiento, la escalabilidad y la comprensión del código.

---

## 🎯 Objetivos del proyecto

- Desarrollar una API REST utilizando Node.js y Express.
- Configurar un servidor y sus respectivos middlewares.
- Implementar rutas para gestionar productos.
- Conectar la aplicación con Firebase Cloud Firestore.
- Implementar autenticación mediante JWT.
- Proteger las rutas que requieren autorización.
- Aplicar una arquitectura organizada en capas.
- Realizar pruebas para verificar el funcionamiento de los endpoints.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Descripción |
|---|---|
| Node.js | Entorno de ejecución de JavaScript. |
| Express | Framework para desarrollar la API REST. |
| Firebase | Plataforma de servicios en la nube. |
| Cloud Firestore | Base de datos NoSQL. |
| JWT | Sistema de autenticación mediante tokens. |
| dotenv | Administración de variables de entorno. |
| CORS | Permite solicitudes desde otros orígenes. |
| body-parser | Procesamiento del cuerpo de las peticiones. |
| Git / GitHub | Control de versiones y almacenamiento del proyecto. |

---

## 📁 Estructura del proyecto

```text
proyecto-final-techlab/
│
├── index.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
│
└── src/
    ├── config/
    │   └── firebase.js
    │
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    │
    ├── middlewares/
    │   ├── auth.middleware.js
    │   └── error.middleware.js
    │
    ├── models/
    │   └── product.model.js
    │
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    │
    └── services/
        ├── auth.service.js
        └── products.service.js
```

### Responsabilidad de cada archivo

- **index.js:** configura y ejecuta el servidor Express.
- **firebase.js:** establece la conexión con Cloud Firestore.
- **auth.routes.js:** define las rutas de autenticación.
- **auth.controller.js:** procesa las solicitudes de login.
- **auth.service.js:** valida credenciales y genera tokens JWT.
- **products.routes.js:** define los endpoints de productos.
- **products.controller.js:** gestiona las solicitudes HTTP.
- **products.service.js:** ejecuta las operaciones sobre Firestore.
- **product.model.js:** define y valida la estructura de los productos.
- **auth.middleware.js:** verifica los tokens de autenticación.
- **error.middleware.js:** centraliza el manejo de errores.

---

# ⚙️ Instalación y configuración

## 1. Requisitos previos

Antes de comenzar, es necesario tener instalado:

- Node.js.
- npm (incluido con Node.js).
- Visual Studio Code o editor de código equivalente.
- Una cuenta de Google.
- Un proyecto creado en Firebase.
- Una herramienta para probar APIs, como Postman o Thunder Client.

## 2. Descargar o clonar el proyecto

Clonar el repositorio desde GitHub:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd proyecto-final-techlab
```

## 3. Instalar las dependencias

Ejecutar el siguiente comando:

```bash
npm install
```

Las dependencias principales utilizadas son:

```bash
npm install express cors body-parser dotenv firebase jsonwebtoken
```

Para comprobar que se instalaron correctamente:

```bash
npm list --depth=0
```

## 4. Configurar Firebase y Cloud Firestore

1. Ingresar a https://console.firebase.google.com/
2. Crear un nuevo proyecto o seleccionar uno existente.
3. Ingresar a la sección **Firestore Database**.
4. Crear una base de datos.
5. Configurar las credenciales necesarias para conectar Node.js con Firebase.
6. Crear la colección `products` cuando se realice la primera escritura.

La conexión se encuentra centralizada en:

```text
src/config/firebase.js
```

## 5. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto.

Ejemplo de configuración:

```env
PORT=3000
JWT_SECRET=TU_CLAVE_SECRETA
FIREBASE_PROJECT_ID=TU_PROJECT_ID
FIREBASE_CLIENT_EMAIL=TU_CLIENT_EMAIL
FIREBASE_PRIVATE_KEY="TU_PRIVATE_KEY"
```

**Importante:** los valores deben reemplazarse por las credenciales reales del proyecto Firebase y una clave secreta propia.

No subir el archivo `.env` a GitHub porque contiene información sensible.

El archivo `.gitignore` debe incluir:

```gitignore
node_modules/
.env
```

Se puede utilizar `.env.example` para documentar las variables necesarias sin publicar sus valores reales.

---

# ▶️ Ejecución del servidor

Una vez configurado el proyecto, ejecutar:

```bash
npm run start
```

El servidor estará disponible en:

```text
http://localhost:3000
```

Para detenerlo, presionar `CTRL + C` en la terminal.

---

# 🔌 Endpoints de la API REST

La API dispone de los siguientes endpoints:

| Método | Endpoint | Descripción | Autenticación |
|---|---|---|---|
| POST | `/auth/login` | Iniciar sesión y obtener JWT. | No |
| GET | `/api/products` | Obtener todos los productos. | No |
| GET | `/api/products/:id` | Obtener un producto por ID. | No |
| POST | `/api/products/create` | Crear un producto. | Sí |
| DELETE | `/api/products/:id` | Eliminar un producto. | Sí |

---

# 🧪 Pruebas de funcionamiento

Las siguientes pruebas permiten comprobar los requerimientos del proyecto.

Se pueden realizar utilizando Postman, Thunder Client o CURL desde la terminal.

## 1. Verificar que el servidor esté funcionando

Ejecutar:

```bash
curl -i http://localhost:3000
```

También se puede probar una ruta inexistente:

```bash
curl -i http://localhost:3000/api/no-existe
```

**Resultado esperado:** respuesta HTTP `404` para una ruta no definida.

## 2. Verificar las dependencias

Ejecutar:

```bash
npm list --depth=0
```

**Resultado esperado:** visualizar las dependencias instaladas del proyecto.

## 3. Consultar todos los productos

**Método:** GET

**URL:**

```text
http://localhost:3000/api/products
```

Comando:

```bash
curl -i http://localhost:3000/api/products
```

**Resultado esperado:** respuesta con la lista de productos almacenados en Firestore.

## 4. Consultar un producto por ID

**Método:** GET

**URL:**

```text
http://localhost:3000/api/products/ID_DEL_PRODUCTO
```

Comando:

```bash
curl -i http://localhost:3000/api/products/ID_DEL_PRODUCTO
```

**Resultado esperado:** obtener los datos correspondientes al producto solicitado.

## 5. Iniciar sesión y obtener un token JWT

**Método:** POST

**URL:**

```text
http://localhost:3000/auth/login
```

Body (JSON):

```json
{
  "email": "admin@techlab.com",
  "password": "tu_password"
}
```

Comando:

```bash
curl -i -X POST http://localhost:3000/auth/login \
-H "Content-Type: application/json" \
-d "{\"email\":\"admin@techlab.com\",\"password\":\"tu_password\"}"
```

**Resultado esperado:** si las credenciales son correctas, el servidor devuelve un token JWT.

Este token será necesario para ejecutar las operaciones protegidas.

## 6. Crear un producto

**Método:** POST

**URL:**

```text
http://localhost:3000/api/products/create
```

Headers:

```text
Content-Type: application/json
Authorization: Bearer TU_TOKEN_JWT
```

Body (JSON):

```json
{
  "name": "Mouse Gamer",
  "price": 25000,
  "stock": 12,
  "category": "perifericos"
}
```

Comando:

```bash
curl -i -X POST http://localhost:3000/api/products/create \
-H "Content-Type: application/json" \
-H "Authorization: Bearer TU_TOKEN_JWT" \
-d "{\"name\":\"Mouse Gamer\",\"price\":25000,\"stock\":12,\"category\":\"perifericos\"}"
```

**Resultado esperado:** el producto se registra correctamente en la colección `products` de Firestore.

## 7. Eliminar un producto

**Método:** DELETE

**URL:**

```text
http://localhost:3000/api/products/ID_DEL_PRODUCTO
```

Headers:

```text
Authorization: Bearer TU_TOKEN_JWT
```

Comando:

```bash
curl -i -X DELETE http://localhost:3000/api/products/ID_DEL_PRODUCTO \
-H "Authorization: Bearer TU_TOKEN_JWT"
```

**Resultado esperado:** el producto identificado se elimina de Firestore.

## 8. Comprobar la protección de rutas mediante JWT

Para comprobar que la autenticación funciona, intentar crear un producto sin enviar el token.

```bash
curl -i -X POST http://localhost:3000/api/products/create \
-H "Content-Type: application/json" \
-d "{\"name\":\"Producto sin autorización\",\"price\":1000,\"stock\":5,\"category\":\"prueba\"}"
```

**Resultado esperado:** el servidor debe rechazar la solicitud con un código HTTP `401` o `403`, según la implementación.

También se puede repetir la prueba utilizando un token inválido.

---

# 🔐 Funcionamiento de la autenticación JWT

El sistema utiliza JSON Web Tokens para controlar el acceso a determinadas operaciones.

El proceso funciona de la siguiente manera:

1. El usuario envía sus credenciales mediante `POST /auth/login`.
2. El servidor verifica los datos recibidos.
3. Si las credenciales son válidas, genera un token JWT.
4. El cliente recibe el token.
5. Para crear o eliminar productos, debe enviar el token en el encabezado `Authorization`.
6. El middleware `auth.middleware.js` verifica la validez del token.
7. Si el token es válido, permite continuar con la operación.
8. Si el token falta o es inválido, rechaza la solicitud.

Formato del encabezado:

```text
Authorization: Bearer TU_TOKEN_JWT
```

---

# ☁️ Base de datos Cloud Firestore

La información de los productos se almacena en una colección denominada:

```text
products
```

Cada documento contiene los siguientes campos:

| Campo | Tipo de dato | Descripción |
|---|---|---|
| name | String | Nombre del producto. |
| price | Number | Precio del producto. |
| stock | Number | Cantidad disponible. |
| category | String | Categoría del producto. |

Ejemplo de documento:

```json
{
  "name": "Mouse Gamer",
  "price": 25000,
  "stock": 12,
  "category": "perifericos"
}
```

La API permite realizar consultas, altas y eliminaciones directamente sobre esta colección.

---

# 🏗️ Arquitectura del proyecto

El proyecto utiliza una arquitectura en capas para separar las responsabilidades.

**Flujo general de una solicitud:**

```text
Cliente
   |
   v
Routes
   |
   v
Middlewares
   |
   v
Controllers
   |
   v
Services
   |
   v
Models / Firestore
   |
   v
Respuesta HTTP
```

### Ventajas de esta arquitectura

- Separación de responsabilidades.
- Código más organizado.
- Facilidad para detectar y corregir errores.
- Mayor facilidad de mantenimiento.
- Posibilidad de ampliar funcionalidades sin modificar toda la aplicación.

---

# 📋 Checklist de requerimientos

| Requerimiento | Verificación |
|---|---|
| Configuración del proyecto Node.js | Estructura y package.json |
| Instalación de dependencias | `npm install` |
| Configuración del servidor Express | `index.js` |
| Configuración de middlewares | CORS y JSON |
| Manejo de rutas inexistentes | Respuesta HTTP 404 |
| Implementación de rutas de productos | GET, POST y DELETE |
| Implementación de autenticación | POST /auth/login |
| Conexión con Firebase | `firebase.js` |
| Persistencia en Firestore | Colección `products` |
| Implementación de JWT | Generación y verificación |
| Protección de rutas | `auth.middleware.js` |
| Arquitectura en capas | Routes, Controllers, Services y Models |

---

# 👨‍💻 Autor

**Proyecto Final — Emanuel Cabral**

Desarrollado como proyecto integrador para demostrar conocimientos en desarrollo backend, APIs REST, bases de datos en la nube y autenticación mediante JWT.

**Tecnologías principales:** Node.js · Express · Firebase · Cloud Firestore · JWT.

---

