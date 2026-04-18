const { randomUUID } = require("node:crypto");
const { createServer } = require("node:http");
const { mkdirSync } = require("node:fs");
const { dirname, resolve } = require("node:path");

const Database = require("better-sqlite3");

let NotFoundError;
let ValidationError;
let getAirbnbServiceServiceHandler;
try {
  ({
    NotFoundError,
    ValidationError,
    getAirbnbServiceServiceHandler
  } = require("../build/smithy/source/typescript-ssdk-codegen/dist-cjs"));
} catch (error) {
  console.error("No se encontro el server SDK generado por Smithy.");
  console.error("Ejecuta: npm run smithy:build && npm run ssdk:install && npm run ssdk:build");
  throw error;
}

const dbPath = resolve(process.env.DB_PATH || "airbnb.db");
mkdirSync(dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS listings (
  id TEXT PRIMARY KEY,
  host_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  price_per_night REAL NOT NULL CHECK(price_per_night > 0),
  available_from TEXT,
  available_to TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)
`);

const listStmt = db.prepare(`
  SELECT
    id,
    host_id,
    title,
    description,
    city,
    country,
    price_per_night,
    available_from,
    available_to,
    created_at,
    updated_at
  FROM listings
  ORDER BY created_at DESC
`);

const getByIdStmt = db.prepare(`
  SELECT
    id,
    host_id,
    title,
    description,
    city,
    country,
    price_per_night,
    available_from,
    available_to,
    created_at,
    updated_at
  FROM listings
  WHERE id = ?
`);

const createStmt = db.prepare(`
  INSERT INTO listings (
    id,
    host_id,
    title,
    description,
    city,
    country,
    price_per_night,
    available_from,
    available_to,
    created_at,
    updated_at
  ) VALUES (
    @id,
    @host_id,
    @title,
    @description,
    @city,
    @country,
    @price_per_night,
    @available_from,
    @available_to,
    @created_at,
    @updated_at
  )
`);

const updateStmt = db.prepare(`
  UPDATE listings
  SET
    host_id = @host_id,
    title = @title,
    description = @description,
    city = @city,
    country = @country,
    price_per_night = @price_per_night,
    available_from = @available_from,
    available_to = @available_to,
    updated_at = @updated_at
  WHERE id = @id
`);

const deleteStmt = db.prepare("DELETE FROM listings WHERE id = ?");

function toListingRecord(row) {
  return {
    listingId: row.id,
    hostId: row.host_id,
    title: row.title,
    description: row.description ?? undefined,
    city: row.city,
    country: row.country,
    pricePerNight: row.price_per_night,
    availableFrom: row.available_from ?? undefined,
    availableTo: row.available_to ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function getListingById(listingId) {
  const row = getByIdStmt.get(listingId);
  return row ? toListingRecord(row) : undefined;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidIsoDate(value) {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function validateCreateInput(input) {
  if (!isNonEmptyString(input.hostId)) {
    throw new ValidationError({ message: "`hostId` es obligatorio y debe ser string." });
  }
  if (!isNonEmptyString(input.title)) {
    throw new ValidationError({ message: "`title` es obligatorio y debe ser string." });
  }
  if (!isNonEmptyString(input.city)) {
    throw new ValidationError({ message: "`city` es obligatorio y debe ser string." });
  }
  if (!isNonEmptyString(input.country)) {
    throw new ValidationError({ message: "`country` es obligatorio y debe ser string." });
  }
  if (
    typeof input.pricePerNight !== "number" ||
    Number.isNaN(input.pricePerNight) ||
    input.pricePerNight <= 0
  ) {
    throw new ValidationError({
      message: "`pricePerNight` es obligatorio y debe ser numero > 0."
    });
  }
  if (input.availableFrom !== undefined && !isValidIsoDate(input.availableFrom)) {
    throw new ValidationError({
      message: "`availableFrom` debe ser fecha valida en formato ISO."
    });
  }
  if (input.availableTo !== undefined && !isValidIsoDate(input.availableTo)) {
    throw new ValidationError({
      message: "`availableTo` debe ser fecha valida en formato ISO."
    });
  }
}

function validateUpdateInput(input) {
  const hasAtLeastOneField =
    input.hostId !== undefined ||
    input.title !== undefined ||
    input.description !== undefined ||
    input.city !== undefined ||
    input.country !== undefined ||
    input.pricePerNight !== undefined ||
    input.availableFrom !== undefined ||
    input.availableTo !== undefined;

  if (!hasAtLeastOneField) {
    throw new ValidationError({
      message: "Debe enviar al menos un campo para actualizar."
    });
  }

  if (input.hostId !== undefined && !isNonEmptyString(input.hostId)) {
    throw new ValidationError({ message: "`hostId` debe ser string no vacio." });
  }
  if (input.title !== undefined && !isNonEmptyString(input.title)) {
    throw new ValidationError({ message: "`title` debe ser string no vacio." });
  }
  if (input.description !== undefined && !isNonEmptyString(input.description)) {
    throw new ValidationError({ message: "`description` debe ser string no vacio." });
  }
  if (input.city !== undefined && !isNonEmptyString(input.city)) {
    throw new ValidationError({ message: "`city` debe ser string no vacio." });
  }
  if (input.country !== undefined && !isNonEmptyString(input.country)) {
    throw new ValidationError({ message: "`country` debe ser string no vacio." });
  }
  if (
    input.pricePerNight !== undefined &&
    (typeof input.pricePerNight !== "number" ||
      Number.isNaN(input.pricePerNight) ||
      input.pricePerNight <= 0)
  ) {
    throw new ValidationError({ message: "`pricePerNight` debe ser numero > 0." });
  }
  if (input.availableFrom !== undefined && !isValidIsoDate(input.availableFrom)) {
    throw new ValidationError({
      message: "`availableFrom` debe ser fecha valida en formato ISO."
    });
  }
  if (input.availableTo !== undefined && !isValidIsoDate(input.availableTo)) {
    throw new ValidationError({
      message: "`availableTo` debe ser fecha valida en formato ISO."
    });
  }
}

const serviceImplementation = {
  CreateListing: async (input) => {
    validateCreateInput(input);

    const now = new Date().toISOString();
    const listingId = randomUUID();

    createStmt.run({
      id: listingId,
      host_id: input.hostId.trim(),
      title: input.title.trim(),
      description: input.description ? input.description.trim() : null,
      city: input.city.trim(),
      country: input.country.trim(),
      price_per_night: input.pricePerNight,
      available_from: input.availableFrom ?? null,
      available_to: input.availableTo ?? null,
      created_at: now,
      updated_at: now
    });

    const listing = getListingById(listingId);
    return { listing };
  },

  ListListings: async () => {
    const rows = listStmt.all();
    return { items: rows.map(toListingRecord) };
  },

  GetListing: async (input) => {
    const listing = getListingById(input.listingId);
    if (!listing) {
      throw new NotFoundError({ message: "Listing no encontrado." });
    }
    return { listing };
  },

  UpdateListing: async (input) => {
    const existing = getListingById(input.listingId);
    if (!existing) {
      throw new NotFoundError({ message: "Listing no encontrado." });
    }

    validateUpdateInput(input);

    updateStmt.run({
      id: input.listingId,
      host_id: input.hostId !== undefined ? input.hostId.trim() : existing.hostId,
      title: input.title !== undefined ? input.title.trim() : existing.title,
      description:
        input.description !== undefined ? input.description.trim() : existing.description ?? null,
      city: input.city !== undefined ? input.city.trim() : existing.city,
      country: input.country !== undefined ? input.country.trim() : existing.country,
      price_per_night:
        input.pricePerNight !== undefined ? input.pricePerNight : existing.pricePerNight,
      available_from:
        input.availableFrom !== undefined ? input.availableFrom : existing.availableFrom ?? null,
      available_to:
        input.availableTo !== undefined ? input.availableTo : existing.availableTo ?? null,
      updated_at: new Date().toISOString()
    });

    const listing = getListingById(input.listingId);
    return { listing };
  },

  DeleteListing: async (input) => {
    const result = deleteStmt.run(input.listingId);
    if (result.changes === 0) {
      throw new NotFoundError({ message: "Listing no encontrado." });
    }
    return {};
  }
};

const validationCustomizer = () => undefined;
const serviceHandler = getAirbnbServiceServiceHandler(
  serviceImplementation,
  validationCustomizer
);

function normalizeHeaders(headers) {
  const normalized = {};
  for (const [name, value] of Object.entries(headers)) {
    if (value === undefined) {
      continue;
    }
    normalized[name.toLowerCase()] = Array.isArray(value) ? value.join(", ") : value;
  }
  return normalized;
}

function readBody(request) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    request.on("end", () => resolveBody(chunks.length > 0 ? Buffer.concat(chunks) : undefined));
    request.on("error", rejectBody);
  });
}

const server = createServer(async (request, response) => {
  try {
    const method = request.method || "GET";
    const host = request.headers.host || "localhost:3000";
    const requestUrl = new URL(request.url || "/", `http://${host}`);

    if (requestUrl.pathname === "/health") {
      response.statusCode = 200;
      response.setHeader("content-type", "application/json");
      response.end(JSON.stringify({ status: "ok", runtime: "smithy-generated-server" }));
      return;
    }

    const query = {};
    for (const [name, value] of requestUrl.searchParams.entries()) {
      if (query[name] === undefined) {
        query[name] = value;
      } else if (Array.isArray(query[name])) {
        query[name].push(value);
      } else {
        query[name] = [query[name], value];
      }
    }

    const body = await readBody(request);
    const smithyRequest = {
      method,
      protocol: "http:",
      hostname: requestUrl.hostname,
      port: requestUrl.port ? Number(requestUrl.port) : undefined,
      path: requestUrl.pathname,
      query,
      headers: normalizeHeaders(request.headers),
      body
    };

    const smithyResponse = await serviceHandler.handle(smithyRequest, {});

    response.statusCode = smithyResponse.statusCode;
    for (const [name, value] of Object.entries(smithyResponse.headers || {})) {
      if (value !== undefined) {
        response.setHeader(name, value);
      }
    }

    if (smithyResponse.body === undefined || smithyResponse.body === null) {
      response.end();
      return;
    }

    if (Buffer.isBuffer(smithyResponse.body)) {
      response.end(smithyResponse.body);
      return;
    }

    if (typeof smithyResponse.body === "string") {
      response.end(smithyResponse.body);
      return;
    }

    if (smithyResponse.body instanceof Uint8Array) {
      response.end(Buffer.from(smithyResponse.body));
      return;
    }

    if (typeof smithyResponse.body.pipe === "function") {
      smithyResponse.body.pipe(response);
      return;
    }

    response.end(String(smithyResponse.body));
  } catch (error) {
    console.error("Unexpected server error:", error);
    response.statusCode = 500;
    response.setHeader("content-type", "application/json");
    response.end(JSON.stringify({ message: "Error interno del servidor." }));
  }
});

const port = Number(process.env.PORT || 3000);
server.listen(port, () => {
  console.log(`Smithy generated server running on http://localhost:${port}`);
});
