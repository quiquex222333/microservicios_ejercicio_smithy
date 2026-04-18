import { randomUUID } from "node:crypto";
import db from "../db.js";
import { CreateListingInput, Listing, UpdateListingInput } from "../types.js";

interface ListingRow {
  id: string;
  host_id: string;
  title: string;
  description: string | null;
  city: string;
  country: string;
  price_per_night: number;
  available_from: string | null;
  available_to: string | null;
  created_at: string;
  updated_at: string;
}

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

function mapRow(row: ListingRow): Listing {
  return {
    listingId: row.id,
    hostId: row.host_id,
    title: row.title,
    description: row.description,
    city: row.city,
    country: row.country,
    pricePerNight: row.price_per_night,
    availableFrom: row.available_from,
    availableTo: row.available_to,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function listListings(): Listing[] {
  const rows = listStmt.all() as ListingRow[];
  return rows.map(mapRow);
}

export function getListingById(listingId: string): Listing | null {
  const row = getByIdStmt.get(listingId) as ListingRow | undefined;
  return row ? mapRow(row) : null;
}

export function createListing(input: CreateListingInput): Listing {
  const now = new Date().toISOString();
  const listingId = randomUUID();

  createStmt.run({
    id: listingId,
    host_id: input.hostId,
    title: input.title,
    description: input.description ?? null,
    city: input.city,
    country: input.country,
    price_per_night: input.pricePerNight,
    available_from: input.availableFrom ?? null,
    available_to: input.availableTo ?? null,
    created_at: now,
    updated_at: now
  });

  const listing = getListingById(listingId);
  if (!listing) {
    throw new Error("No se pudo recuperar el listing recién creado.");
  }
  return listing;
}

export function updateListing(
  listingId: string,
  input: UpdateListingInput
): Listing | null {
  const existing = getListingById(listingId);
  if (!existing) {
    return null;
  }

  updateStmt.run({
    id: listingId,
    host_id: input.hostId ?? existing.hostId,
    title: input.title ?? existing.title,
    description: input.description !== undefined ? input.description : existing.description,
    city: input.city ?? existing.city,
    country: input.country ?? existing.country,
    price_per_night: input.pricePerNight ?? existing.pricePerNight,
    available_from:
      input.availableFrom !== undefined ? input.availableFrom : existing.availableFrom,
    available_to: input.availableTo !== undefined ? input.availableTo : existing.availableTo,
    updated_at: new Date().toISOString()
  });

  return getListingById(listingId);
}

export function deleteListing(listingId: string): boolean {
  const result = deleteStmt.run(listingId);
  return result.changes > 0;
}
