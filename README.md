# Airbnb Microservice REST + Smithy (TypeScript)

Microservicio local de listings estilo Airbnb ejecutado desde **codigo generado por Smithy (Server SDK TypeScript)**, con persistencia en SQLite.

## Estructura

- `smithy/airbnb.smithy`: contrato API (modelo fuente)
- `smithy-build.json`: configuracion de codegen (cliente + server SDK)
- `scripts/smithy-generated-server.cjs`: runtime HTTP que usa handlers generados por Smithy
- `docker-compose.yml` y `Dockerfile`: ejecucion en contenedor

## Requisitos

- Node.js 20+
- Java 17+
- Smithy CLI
- Docker (opcional)

## Correr en local (servicio generado por Smithy)

```bash
npm install
npm run dev:smithy
```

`npm run dev:smithy` hace:

1. `smithy build`
2. Instala deps del server SDK generado
3. Compila server SDK generado
4. Arranca `scripts/smithy-generated-server.cjs`

Health check:

```bash
curl http://localhost:3000/health
```

## Correr en Docker (servicio generado por Smithy)

Primero genera y compila el server SDK en host:

```bash
npm run smithy:build
npm run ssdk:install
npm run ssdk:build
```

Luego levanta Docker:

```bash
docker compose up --build -d
```

Ver estado y logs:

```bash
docker compose ps
docker compose logs -f airbnb-api
```

Detener:

```bash
docker compose down
```

La DB persiste en el volumen `airbnb_data`.

## CRUD de prueba

Crear:

```bash
curl -X POST http://localhost:3000/listings \
  -H "Content-Type: application/json" \
  -d '{
    "hostId": "host-001",
    "title": "Departamento centrico",
    "description": "2 habitaciones, wifi y cocina equipada",
    "city": "La Paz",
    "country": "Bolivia",
    "pricePerNight": 55,
    "availableFrom": "2026-04-20T00:00:00.000Z",
    "availableTo": "2026-05-20T00:00:00.000Z"
  }'
```

Listar:

```bash
curl http://localhost:3000/listings
```

Obtener por id:

```bash
curl http://localhost:3000/listings/<listingId>
```

Actualizar:

```bash
curl -X PUT http://localhost:3000/listings/<listingId> \
  -H "Content-Type: application/json" \
  -d '{
    "pricePerNight": 65,
    "description": "Precio actualizado con desayuno incluido"
  }'
```

Eliminar:

```bash
curl -X DELETE http://localhost:3000/listings/<listingId>
```
