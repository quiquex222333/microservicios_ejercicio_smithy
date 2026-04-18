// smithy-typescript generated code
/**
 * @public
 */
export interface CreateListingInput {
  hostId: string | undefined;
  title: string | undefined;
  description?: string | undefined;
  city: string | undefined;
  country: string | undefined;
  pricePerNight: number | undefined;
  availableFrom?: string | undefined;
  availableTo?: string | undefined;
}

/**
 * @public
 */
export interface ListingRecord {
  listingId: string | undefined;
  hostId: string | undefined;
  title: string | undefined;
  description?: string | undefined;
  city: string | undefined;
  country: string | undefined;
  pricePerNight: number | undefined;
  availableFrom?: string | undefined;
  availableTo?: string | undefined;
  createdAt: string | undefined;
  updatedAt: string | undefined;
}

/**
 * @public
 */
export interface CreateListingOutput {
  listing: ListingRecord | undefined;
}

/**
 * @public
 */
export interface DeleteListingInput {
  listingId: string | undefined;
}

/**
 * @public
 */
export interface GetListingInput {
  listingId: string | undefined;
}

/**
 * @public
 */
export interface GetListingOutput {
  listing: ListingRecord | undefined;
}

/**
 * @public
 */
export interface ListListingsOutput {
  items: ListingRecord[] | undefined;
}

/**
 * @public
 */
export interface UpdateListingInput {
  listingId: string | undefined;
  hostId?: string | undefined;
  title?: string | undefined;
  description?: string | undefined;
  city?: string | undefined;
  country?: string | undefined;
  pricePerNight?: number | undefined;
  availableFrom?: string | undefined;
  availableTo?: string | undefined;
}

/**
 * @public
 */
export interface UpdateListingOutput {
  listing: ListingRecord | undefined;
}
