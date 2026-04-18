export interface Listing {
  listingId: string;
  hostId: string;
  title: string;
  description: string | null;
  city: string;
  country: string;
  pricePerNight: number;
  availableFrom: string | null;
  availableTo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateListingInput {
  hostId: string;
  title: string;
  description?: string;
  city: string;
  country: string;
  pricePerNight: number;
  availableFrom?: string;
  availableTo?: string;
}

export interface UpdateListingInput {
  hostId?: string;
  title?: string;
  description?: string | null;
  city?: string;
  country?: string;
  pricePerNight?: number;
  availableFrom?: string | null;
  availableTo?: string | null;
}
