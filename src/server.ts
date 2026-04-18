import express, { NextFunction, Request, Response } from "express";
import {
  createListing,
  deleteListing,
  getListingById,
  listListings,
  updateListing
} from "./repositories/listingRepository.js";
import { CreateListingInput, UpdateListingInput } from "./types.js";

const app = express();
app.use(express.json());

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidIsoDate(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function validateCreateInput(body: unknown): {
  ok: true;
  data: CreateListingInput;
} | { ok: false; message: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "El body debe ser un objeto JSON." };
  }

  const candidate = body as Record<string, unknown>;

  if (!isNonEmptyString(candidate.hostId)) {
    return { ok: false, message: "`hostId` es obligatorio y debe ser string." };
  }
  if (!isNonEmptyString(candidate.title)) {
    return { ok: false, message: "`title` es obligatorio y debe ser string." };
  }
  if (!isNonEmptyString(candidate.city)) {
    return { ok: false, message: "`city` es obligatorio y debe ser string." };
  }
  if (!isNonEmptyString(candidate.country)) {
    return { ok: false, message: "`country` es obligatorio y debe ser string." };
  }
  if (
    typeof candidate.pricePerNight !== "number" ||
    Number.isNaN(candidate.pricePerNight) ||
    candidate.pricePerNight <= 0
  ) {
    return {
      ok: false,
      message: "`pricePerNight` es obligatorio y debe ser número > 0."
    };
  }

  if (
    candidate.availableFrom !== undefined &&
    !isValidIsoDate(candidate.availableFrom)
  ) {
    return {
      ok: false,
      message: "`availableFrom` debe ser una fecha válida en formato ISO."
    };
  }

  if (candidate.availableTo !== undefined && !isValidIsoDate(candidate.availableTo)) {
    return {
      ok: false,
      message: "`availableTo` debe ser una fecha válida en formato ISO."
    };
  }

  return {
    ok: true,
    data: {
      hostId: candidate.hostId.trim(),
      title: candidate.title.trim(),
      description: isNonEmptyString(candidate.description)
        ? candidate.description.trim()
        : undefined,
      city: candidate.city.trim(),
      country: candidate.country.trim(),
      pricePerNight: candidate.pricePerNight,
      availableFrom: candidate.availableFrom,
      availableTo: candidate.availableTo
    }
  };
}

function validateUpdateInput(body: unknown): {
  ok: true;
  data: UpdateListingInput;
} | { ok: false; message: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "El body debe ser un objeto JSON." };
  }

  const candidate = body as Record<string, unknown>;
  const data: UpdateListingInput = {};

  if (candidate.hostId !== undefined) {
    if (!isNonEmptyString(candidate.hostId)) {
      return { ok: false, message: "`hostId` debe ser string no vacío." };
    }
    data.hostId = candidate.hostId.trim();
  }

  if (candidate.title !== undefined) {
    if (!isNonEmptyString(candidate.title)) {
      return { ok: false, message: "`title` debe ser string no vacío." };
    }
    data.title = candidate.title.trim();
  }

  if (candidate.description !== undefined) {
    if (candidate.description !== null && !isNonEmptyString(candidate.description)) {
      return { ok: false, message: "`description` debe ser string no vacío o null." };
    }
    data.description = candidate.description === null ? null : candidate.description.trim();
  }

  if (candidate.city !== undefined) {
    if (!isNonEmptyString(candidate.city)) {
      return { ok: false, message: "`city` debe ser string no vacío." };
    }
    data.city = candidate.city.trim();
  }

  if (candidate.country !== undefined) {
    if (!isNonEmptyString(candidate.country)) {
      return { ok: false, message: "`country` debe ser string no vacío." };
    }
    data.country = candidate.country.trim();
  }

  if (candidate.pricePerNight !== undefined) {
    if (
      typeof candidate.pricePerNight !== "number" ||
      Number.isNaN(candidate.pricePerNight) ||
      candidate.pricePerNight <= 0
    ) {
      return { ok: false, message: "`pricePerNight` debe ser número > 0." };
    }
    data.pricePerNight = candidate.pricePerNight;
  }

  if (candidate.availableFrom !== undefined) {
    if (candidate.availableFrom !== null && !isValidIsoDate(candidate.availableFrom)) {
      return {
        ok: false,
        message: "`availableFrom` debe ser fecha ISO válida o null."
      };
    }
    data.availableFrom = candidate.availableFrom === null ? null : candidate.availableFrom;
  }

  if (candidate.availableTo !== undefined) {
    if (candidate.availableTo !== null && !isValidIsoDate(candidate.availableTo)) {
      return {
        ok: false,
        message: "`availableTo` debe ser fecha ISO válida o null."
      };
    }
    data.availableTo = candidate.availableTo === null ? null : candidate.availableTo;
  }

  if (Object.keys(data).length === 0) {
    return { ok: false, message: "Debe enviar al menos un campo para actualizar." };
  }

  return { ok: true, data };
}

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.post("/listings", (req: Request, res: Response) => {
  const validation = validateCreateInput(req.body);
  if (!validation.ok) {
    return res.status(400).json({ message: validation.message });
  }

  const listing = createListing(validation.data);
  return res.status(201).json({ listing });
});

app.get("/listings", (_req: Request, res: Response) => {
  return res.status(200).json({ items: listListings() });
});

app.get("/listings/:listingId", (req: Request, res: Response) => {
  const listing = getListingById(req.params.listingId);
  if (!listing) {
    return res.status(404).json({ message: "Listing no encontrado." });
  }
  return res.status(200).json({ listing });
});

app.put("/listings/:listingId", (req: Request, res: Response) => {
  const validation = validateUpdateInput(req.body);
  if (!validation.ok) {
    return res.status(400).json({ message: validation.message });
  }

  const listing = updateListing(req.params.listingId, validation.data);
  if (!listing) {
    return res.status(404).json({ message: "Listing no encontrado." });
  }

  return res.status(200).json({ listing });
});

app.delete("/listings/:listingId", (req: Request, res: Response) => {
  const deleted = deleteListing(req.params.listingId);
  if (!deleted) {
    return res.status(404).json({ message: "Listing no encontrado." });
  }
  return res.status(204).send();
});

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  return res.status(500).json({ message: "Error interno del servidor." });
});

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Airbnb microservice running on http://localhost:${port}`);
});
