# Airbnb Microservice REST + Smithy (TypeScript)

Microservicio local para gestionar **listings** estilo Airbnb, con:

- Contrato API en `Smithy`
- API REST en `Express` (TypeScript)
- CRUD persistido en base de datos local `SQLite`

## 1) Estructura

- `smithy/airbnb.smithy`: contrato del servicio y operaciones CRUD
- `smithy-build.json`: configuración base para herramientas Smithy
- `src/server.ts`: endpoints REST
- `src/repositories/listingRepository.ts`: acceso a datos
- `src/db.ts`: inicialización de base de datos y tabla

## 2) Ejecutar en local

```bash
npm install
npm run dev
```

Servidor por defecto:

```txt
http://localhost:3000
```

Health check:

```bash
curl http://localhost:3000/health
```

## 3) CRUD de Listings

### Crear (Create)

```bash
curl -X POST http://localhost:3000/listings \
  -H "Content-Type: application/json" \
  -d '{
    "hostId": "host-001",
    "title": "Departamento céntrico",
    "description": "2 habitaciones, wifi y cocina equipada",
    "city": "La Paz",
    "country": "Bolivia",
    "pricePerNight": 55,
    "availableFrom": "2026-04-20T00:00:00.000Z",
    "availableTo": "2026-05-20T00:00:00.000Z"
  }'
```

### Listar (List)

```bash
curl http://localhost:3000/listings
```

### Obtener por id (Read)

```bash
curl http://localhost:3000/listings/<listingId>
```

### Actualizar (Update)

```bash
curl -X PUT http://localhost:3000/listings/<listingId> \
  -H "Content-Type: application/json" \
  -d '{
    "pricePerNight": 65,
    "description": "Precio actualizado con desayuno incluido"
  }'
```

Para limpiar campos opcionales:

```bash
curl -X PUT http://localhost:3000/listings/<listingId> \
  -H "Content-Type: application/json" \
  -d '{
    "description": null,
    "availableFrom": null,
    "availableTo": null
  }'
```

### Eliminar (Delete)

```bash
curl -X DELETE http://localhost:3000/listings/<listingId>
```

## 4) Contrato Smithy

El contrato define `AirbnbService` con protocolo `restJson1` y las operaciones:

- `CreateListing`
- `GetListing`
- `ListListings`
- `UpdateListing`
- `DeleteListing`

Archivo:

- `smithy/airbnb.smithy`
