# Cargo Directo — Frontend

Aplicación web (React + Vite) para el sistema de gestión de envíos de carga entre empresas. Consume la API REST desplegada en API Gateway / Lambda.

## Páginas

1. **Nueva solicitud** (`/`) — formulario para registrar un envío
2. **Consultar envío** (`/consultar`) — ver estado y avanzarlo manualmente (simula al transportista)
3. **Reportes** (`/reportes`) — los 3 reportes calculados en paralelo por `lambda-reportes`

## Cómo correrlo en local

```bash
npm install
cp .env.example .env
```

Editá `.env` y poné tu Invoke URL real de API Gateway (la de la Fase 7 de la guía), por ejemplo:

```
VITE_API_URL=https://p0z4nc0pjc.execute-api.us-west-1.amazonaws.com/dev
```

Luego:

```bash
npm run dev
```

Se abre en `http://localhost:5173`.

## Desplegar a AWS Amplify

1. Subí este proyecto a un repositorio de GitHub
2. Consola AWS → Amplify → *Host web app* → conectá el repo y la rama `main`
3. En **App settings → Environment variables**, agregá `VITE_API_URL` con la misma URL que usaste en local
4. *Save and deploy*

Cada `git push` a `main` vuelve a desplegar automáticamente.
