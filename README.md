# Backend API - SST VINUS (MongoDB)

Esta API guarda registros de usuarios en MongoDB (Atlas) para que el registro del aplicativo Android no dependa solo de almacenamiento local.

## 1) Requisitos

- Node.js 18+
- MongoDB Atlas (o MongoDB local)

## 2) Configuracion

1. Crea una base en MongoDB Atlas (ej: `sst_vinus`) y un usuario con permisos de lectura/escritura.

2. Copiar variables de entorno:

```bash
cp .env.example .env
```

3. Editar `.env` con tu `MONGODB_URI` y `MONGODB_DB`.

## 3) Ejecutar

```bash
npm install
npm start
```

La API queda en:

- `GET /api/health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

## 4) Body de registro

```json
{
  "fullName": "Maria Camila Monsalve",
  "email": "maria@vinus.com.co",
  "vehicleType": "Automovil",
  "role": "Operativo",
  "password": "ClaveSegura123"
}
```

## 5) Integracion con Android

En la app Android, el endpoint base se toma de `@string/api_base_url`.

- Emulador: usa `http://10.0.2.2:3000`
- Celular real: usa la IP LAN de tu PC, por ejemplo `http://192.168.1.20:3000`

## 6) Vercel (publico)

En Vercel agrega variables de entorno:

- `MONGODB_URI`
- `MONGODB_DB`
- `CORPORATE_DOMAIN`

Luego haz redeploy y valida:

- `GET /api/health` -> `{"status":"ok"}`


