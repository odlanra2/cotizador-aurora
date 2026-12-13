# Cotizador Aurora

Cotizador de planes de salud (solo frontend) desarrollado con **Angular 21 + SSR**.
El flujo tiene 4 pasos: registro, datos de las personas, selección/comparación de planes y resumen.
Los datos viven en memoria del navegador (no hay base de datos ni backend propio).

## Requisitos y versiones

Versiones con las que se desarrolló y probó el proyecto:

| Herramienta | Versión |
| --- | --- |
| Node.js | 25.5.0 (local). Para producción usar **22 LTS o 24 LTS** |
| npm | 11.8.0 |
| Angular CLI | 21.2.33 |
| Angular | 21.2.27 |
| @angular/ssr | 21.2.33 |
| TypeScript | 5.9.3 |
| Vitest | 4.1.12 |
| Express | 5.1.0 |

> Importante: Angular 21 no soporta Node 25 (versión impar). En producción instala
> Node 22 LTS o 24 LTS (por ejemplo agregando un `.nvmrc` con `24`).

## Instalación

```bash
npm ci
```

Usa `npm ci` (no `npm install`) para respetar `package-lock.json` y tener builds reproducibles.

## Comandos

### Desarrollo

```bash
npm start          # equivale a: ng serve
```

Abre `http://localhost:4200/`. Recarga automática al guardar cambios.

### Pruebas

```bash
npm test                      # modo watch (desarrollo)
npm test -- --watch=false     # una sola ejecución (CI)
```

Las pruebas usan **Vitest**. Incluyen el cálculo de precios (`src/app/domain/pricing.spec.ts`)
y las pruebas base de componentes.

### Build de producción (con SSR)

```bash
npm run build
```

Genera la salida en:

```
dist/cotizador-aurora/
├── browser/   # assets estáticos + rutas prerenderizadas
└── server/    # server.mjs (Express + Angular SSR)
```

### Probar el build SSR localmente

```bash
npm run serve:ssr:cotizador-aurora
```

Servidor en `http://localhost:4000`. El puerto se puede cambiar con la variable `PORT`:

```bash
# PowerShell
$env:PORT=8080; npm run serve:ssr:cotizador-aurora

# bash
PORT=8080 npm run serve:ssr:cotizador-aurora
```

## Despliegue en producción (SSR)

La app **no es solo estática**: necesita un runtime de Node porque usa SSR.
No la subas únicamente como sitio estático (Netlify/Vercel estático) salvo que configures
un adaptador SSR o uses solo las rutas prerenderizadas.

Checklist:

1. **Runtime Node**: usar Node 22 o 24 LTS (`NODE_ENV=production`).
2. **Build**: ejecutar `npm ci && npm run build` en el pipeline.
3. **Arranque**: `node dist/cotizador-aurora/server/server.mjs`.
4. **Puerto**: el servidor lee `PORT` (por defecto `4000`). Plataformas como
   Cloud Run/Render/Railway inyectan `PORT`; no lo hardcodees.
5. **Proxy/TLS**: ponlo detrás de Nginx, Caddy o el balanceador de la plataforma
   (HTTPS, compresión gzip/brotli, timeouts).
6. **Assets estáticos**: `server.ts` sirve `browser/` con cache de 1 año
   (los nombres incluyen hash). Idealmente también un CDN delante.
7. **Rutas prerenderizadas**: el build prerenderiza las rutas estáticas; las
   navegaciones internas se hidratan en el cliente.
8. **Datos**: el estado de la cotización es en memoria (sin DB). Al reiniciar el
   servidor o recargar el navegador se pierde. Es intencional para esta prueba.
9. **Privacidad**: no se persiste ni registra fecha de nacimiento, condición de
   fumador ni contraseña; la contraseña se descarta tras el registro.

### Ejemplo con Docker

```dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./
RUN npm ci --omit=dev
EXPOSE 4000
CMD ["node", "dist/cotizador-aurora/server/server.mjs"]
```

```bash
docker build -t cotizador-aurora .
docker run -p 4000:4000 -e PORT=4000 cotizador-aurora
```

## Estructura del proyecto

```
src/app/
├── domain/        # entidades + pricing.ts (reglas puras, sin Angular)
├── data/          # JSON de planes y estado global (en memoria)
├── pages/         # registro, datos, planes, resumen
├── shared/        # guard de rutas
└── util/          # helpers (cálculo de edad, validación de fecha)
```
