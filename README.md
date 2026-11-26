# FastShip – API REST de gestión de envíos

**Curso:** Bases de Datos Avanzadas 
**Autor:** Josimar Emilio Llerena Pinto

## 1. Problema y objetivo

FastShip necesita registrar, consultar, actualizar y eliminar envíos, consultar los activos y buscarlos por ID de pedido. Esta solución implementa el backend REST con Node.js, Express, Mongoose y MongoDB. No incluye Angular porque el examen solicita el backend.

## 2. Arquitectura

```mermaid
flowchart LR
    A[Postman] --> B[Express]
    B --> C[routes/envios.js]
    C --> D[Controlador]
    D --> E[Modelo Mongoose]
    E --> F[(MongoDB: fastship.envios)]
```

## 3. Requisitos

•	Windows 7 o superior
• Instalador del software MongoDB (https://www.mongodb.com/try/download/compass) 
•	Instalador del software Node.js (https://nodejs.org/)
•	Instalador de MongoDB Community Server (https://www.mongodb.com/try/download/community) (Motor de base de datos)
•	Instalador de Visual Studio Code (https://code.visualstudio.com/)
•	Instalador de Postman (https://www.postman.com/downloads/) (Pruebas de la API REST)
•	Instalador de Git (https://git-scm.com/downloads) (Publicación del repositorio)

## 4. Estructura del proyecto

```text
fastship-api/
├── controllers/envio.controller.js
├── models/envio.model.js
├── routes/envios.js
├── middleware/errorHandler.js
├── postman/FastShip.postman_collection.json
├── tests/estructura.test.js
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 5. Instalación

1. Clona el repositorio desde su página de GitHub (Code → HTTPS):

```powershell
git clone https://github.com/josimar-develop/jllerena-fastship-api.git
cd fastship-api
```
3. Abre Terminal → New Terminal y ejecuta:

```cmd
node --version
npm --version
npm install
```

## 6. Configuración de MongoDB local
### 6.1. Iniciar MongoDB

Instala Community Server como servicio de Windows. Compass por sí solo no instala ni sustituye el motor. En CMD verifica:

```cmd
sc query MongoDB
```

Si está detenido, abre CMD como administrador y ejecuta `net start MongoDB`. En PowerShell puedes usar `Get-Service MongoDB` y `Start-Service MongoDB`.

### 6.2. Conectar Compass

Abre Compass → Add new connection → introduce `mongodb://127.0.0.1:27017` → Connect. Crea la base `fastship` y colección `envios` mediante Create Database.

### 6.3. Crear `.env`

En la carpeta que contiene `app.js`, copia la plantilla si todavía no existe el archivo real.

CMD:
```cmd
copy .env.example .env
```

PowerShell:
```powershell
Copy-Item .env.example .env
```

Contenido de `.env`:
```dotenv
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/fastship
CORS_ORIGIN=http://localhost:4200
```

Para verificar la configuración:
```cmd
node -e "require('dotenv').config(); console.log(Boolean(process.env.MONGO_URI))"
```

## 7. Ejecución del servidor

```cmd
npm run dev
```

Respuesta esperada:
```text
Conectado a MongoDB
FastShip: http://localhost:3000
```

Abre [http://localhost:3000](http://localhost:3000). 
Respuesta esperada:
```json
{"mensaje":"API FastShip operativa"}
```

Mantén la terminal abierta durante las pruebas. Para detener el servidor usa Ctrl+C. Para iniciar sin nodemon usa `npm start`.

## 8. Modelo de datos

| Campo                |  Tipo               | Reglas                      |
|----------------------|---------------------|-----------------------------|
| idPedido             | String              | requerido, único, 3–40 caracteres |
| remitente            | String              | requerido, 2–100 caracteres |
| destinatario         | String              | requerido, 2–100 caracteres |
| direccionEntrega     | String              | requerido, 5–200 caracteres |
| estado               | String              | `pendiente`, `en tránsito`, `entregado`; por defecto `pendiente` |
| createdAt, updatedAt | Date                | automáticos                 |
| _id                  | ObjectId            | generado por MongoDB        | 

Se precisa que: `idPedido` tiene índice único. Se crea índice compuesto `(estado, createdAt)` para la consulta de activos. `unique` es un índice, no un validador de Mongoose.

## 9. Endpoints

| Método           |        URL           | Resultado esperado |
|------------------|--------------------- |--------------------|
| POST             |    `/api/envios`     | 201, crea un envío |
| GET              | `/api/envios`        | 200, lista todos   |
| GET              | `/api/envios/activos`| 200, pendientes o en tránsito |
| GET              | `/api/envios/pedido/:idPedido` | 200 o 404 |
| GET              | `/api/envios/:id`    | 200, 400 o 404     |
| PUT              | `/api/envios/:id`    | 200, 400 o 404; actualización de campos proporcionados |
| PATCH            | `/api/envios/:id/estado` | 200, 400 o 404 |
| DELETE           | `/api/envios/:id`    | 200, 400 o 404     |

## 10. Pruebas

Importa `postman/FastShip.postman_collection.json` en Postman. Ejecuta **Crear envío** primero: la colección guardará automáticamente `mongoId`. Después ejecuta las demás solicitudes, dejando **Eliminar envío** para el final. Para probar duplicados, ejecuta el POST con el mismo `idPedido` dos veces. Prueba un estado inválido como `perdido` para obtener 400.