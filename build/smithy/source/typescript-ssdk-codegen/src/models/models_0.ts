// smithy-typescript generated code
import {
  CompositeCollectionValidator as __CompositeCollectionValidator,
  CompositeStructureValidator as __CompositeStructureValidator,
  CompositeValidator as __CompositeValidator,
  MultiConstraintValidator as __MultiConstraintValidator,
  NoOpValidator as __NoOpValidator,
  RequiredValidator as __RequiredValidator,
  ValidationFailure as __ValidationFailure,
} from "@aws-smithy/server-common";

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

export namespace CreateListingInput {
  const memberValidators : {
    hostId?: __MultiConstraintValidator<string>,
    title?: __MultiConstraintValidator<string>,
    description?: __MultiConstraintValidator<string>,
    city?: __MultiConstraintValidator<string>,
    country?: __MultiConstraintValidator<string>,
    pricePerNight?: __MultiConstraintValidator<number>,
    availableFrom?: __MultiConstraintValidator<string>,
    availableTo?: __MultiConstraintValidator<string>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: CreateListingInput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "hostId": {
            memberValidators["hostId"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "title": {
            memberValidators["title"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "description": {
            memberValidators["description"] = new __NoOpValidator();
            break;
          }
          case "city": {
            memberValidators["city"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "country": {
            memberValidators["country"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "pricePerNight": {
            memberValidators["pricePerNight"] = new __CompositeValidator<number>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "availableFrom": {
            memberValidators["availableFrom"] = new __NoOpValidator();
            break;
          }
          case "availableTo": {
            memberValidators["availableTo"] = new __NoOpValidator();
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("hostId").validate(obj.hostId, `${path}/hostId`),
      ...getMemberValidator("title").validate(obj.title, `${path}/title`),
      ...getMemberValidator("description").validate(obj.description, `${path}/description`),
      ...getMemberValidator("city").validate(obj.city, `${path}/city`),
      ...getMemberValidator("country").validate(obj.country, `${path}/country`),
      ...getMemberValidator("pricePerNight").validate(obj.pricePerNight, `${path}/pricePerNight`),
      ...getMemberValidator("availableFrom").validate(obj.availableFrom, `${path}/availableFrom`),
      ...getMemberValidator("availableTo").validate(obj.availableTo, `${path}/availableTo`),
    ];
  }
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

export namespace ListingRecord {
  const memberValidators : {
    listingId?: __MultiConstraintValidator<string>,
    hostId?: __MultiConstraintValidator<string>,
    title?: __MultiConstraintValidator<string>,
    description?: __MultiConstraintValidator<string>,
    city?: __MultiConstraintValidator<string>,
    country?: __MultiConstraintValidator<string>,
    pricePerNight?: __MultiConstraintValidator<number>,
    availableFrom?: __MultiConstraintValidator<string>,
    availableTo?: __MultiConstraintValidator<string>,
    createdAt?: __MultiConstraintValidator<string>,
    updatedAt?: __MultiConstraintValidator<string>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: ListingRecord, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listingId": {
            memberValidators["listingId"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "hostId": {
            memberValidators["hostId"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "title": {
            memberValidators["title"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "description": {
            memberValidators["description"] = new __NoOpValidator();
            break;
          }
          case "city": {
            memberValidators["city"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "country": {
            memberValidators["country"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "pricePerNight": {
            memberValidators["pricePerNight"] = new __CompositeValidator<number>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "availableFrom": {
            memberValidators["availableFrom"] = new __NoOpValidator();
            break;
          }
          case "availableTo": {
            memberValidators["availableTo"] = new __NoOpValidator();
            break;
          }
          case "createdAt": {
            memberValidators["createdAt"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "updatedAt": {
            memberValidators["updatedAt"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listingId").validate(obj.listingId, `${path}/listingId`),
      ...getMemberValidator("hostId").validate(obj.hostId, `${path}/hostId`),
      ...getMemberValidator("title").validate(obj.title, `${path}/title`),
      ...getMemberValidator("description").validate(obj.description, `${path}/description`),
      ...getMemberValidator("city").validate(obj.city, `${path}/city`),
      ...getMemberValidator("country").validate(obj.country, `${path}/country`),
      ...getMemberValidator("pricePerNight").validate(obj.pricePerNight, `${path}/pricePerNight`),
      ...getMemberValidator("availableFrom").validate(obj.availableFrom, `${path}/availableFrom`),
      ...getMemberValidator("availableTo").validate(obj.availableTo, `${path}/availableTo`),
      ...getMemberValidator("createdAt").validate(obj.createdAt, `${path}/createdAt`),
      ...getMemberValidator("updatedAt").validate(obj.updatedAt, `${path}/updatedAt`),
    ];
  }
}

/**
 * @public
 */
export interface CreateListingOutput {
  listing: ListingRecord | undefined;
}

export namespace CreateListingOutput {
  const memberValidators : {
    listing?: __MultiConstraintValidator<ListingRecord>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: CreateListingOutput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listing": {
            memberValidators["listing"] = new __CompositeStructureValidator<ListingRecord>(
              new __CompositeValidator<ListingRecord>([
                new __RequiredValidator(),
              ]),
              ListingRecord.validate
            );
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listing").validate(obj.listing, `${path}/listing`),
    ];
  }
}

/**
 * @public
 */
export interface DeleteListingInput {
  listingId: string | undefined;
}

export namespace DeleteListingInput {
  const memberValidators : {
    listingId?: __MultiConstraintValidator<string>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: DeleteListingInput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listingId": {
            memberValidators["listingId"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listingId").validate(obj.listingId, `${path}/listingId`),
    ];
  }
}

/**
 * @public
 */
export interface GetListingInput {
  listingId: string | undefined;
}

export namespace GetListingInput {
  const memberValidators : {
    listingId?: __MultiConstraintValidator<string>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: GetListingInput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listingId": {
            memberValidators["listingId"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listingId").validate(obj.listingId, `${path}/listingId`),
    ];
  }
}

/**
 * @public
 */
export interface GetListingOutput {
  listing: ListingRecord | undefined;
}

export namespace GetListingOutput {
  const memberValidators : {
    listing?: __MultiConstraintValidator<ListingRecord>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: GetListingOutput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listing": {
            memberValidators["listing"] = new __CompositeStructureValidator<ListingRecord>(
              new __CompositeValidator<ListingRecord>([
                new __RequiredValidator(),
              ]),
              ListingRecord.validate
            );
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listing").validate(obj.listing, `${path}/listing`),
    ];
  }
}

/**
 * @public
 */
export interface ListListingsOutput {
  items: ListingRecord[] | undefined;
}

export namespace ListListingsOutput {
  const memberValidators : {
    items?: __MultiConstraintValidator<Iterable<ListingRecord>>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: ListListingsOutput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "items": {
            memberValidators["items"] = new __CompositeCollectionValidator<ListingRecord>(
              new __CompositeValidator<ListingRecord[]>([
                new __RequiredValidator(),
              ]),
              new __CompositeStructureValidator<ListingRecord>(
                new __NoOpValidator(),
                ListingRecord.validate
              )
            );
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("items").validate(obj.items, `${path}/items`),
    ];
  }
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

export namespace UpdateListingInput {
  const memberValidators : {
    listingId?: __MultiConstraintValidator<string>,
    hostId?: __MultiConstraintValidator<string>,
    title?: __MultiConstraintValidator<string>,
    description?: __MultiConstraintValidator<string>,
    city?: __MultiConstraintValidator<string>,
    country?: __MultiConstraintValidator<string>,
    pricePerNight?: __MultiConstraintValidator<number>,
    availableFrom?: __MultiConstraintValidator<string>,
    availableTo?: __MultiConstraintValidator<string>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: UpdateListingInput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listingId": {
            memberValidators["listingId"] = new __CompositeValidator<string>([
              new __RequiredValidator(),
            ]);
            break;
          }
          case "hostId": {
            memberValidators["hostId"] = new __NoOpValidator();
            break;
          }
          case "title": {
            memberValidators["title"] = new __NoOpValidator();
            break;
          }
          case "description": {
            memberValidators["description"] = new __NoOpValidator();
            break;
          }
          case "city": {
            memberValidators["city"] = new __NoOpValidator();
            break;
          }
          case "country": {
            memberValidators["country"] = new __NoOpValidator();
            break;
          }
          case "pricePerNight": {
            memberValidators["pricePerNight"] = new __NoOpValidator();
            break;
          }
          case "availableFrom": {
            memberValidators["availableFrom"] = new __NoOpValidator();
            break;
          }
          case "availableTo": {
            memberValidators["availableTo"] = new __NoOpValidator();
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listingId").validate(obj.listingId, `${path}/listingId`),
      ...getMemberValidator("hostId").validate(obj.hostId, `${path}/hostId`),
      ...getMemberValidator("title").validate(obj.title, `${path}/title`),
      ...getMemberValidator("description").validate(obj.description, `${path}/description`),
      ...getMemberValidator("city").validate(obj.city, `${path}/city`),
      ...getMemberValidator("country").validate(obj.country, `${path}/country`),
      ...getMemberValidator("pricePerNight").validate(obj.pricePerNight, `${path}/pricePerNight`),
      ...getMemberValidator("availableFrom").validate(obj.availableFrom, `${path}/availableFrom`),
      ...getMemberValidator("availableTo").validate(obj.availableTo, `${path}/availableTo`),
    ];
  }
}

/**
 * @public
 */
export interface UpdateListingOutput {
  listing: ListingRecord | undefined;
}

export namespace UpdateListingOutput {
  const memberValidators : {
    listing?: __MultiConstraintValidator<ListingRecord>,
  } = {};
  /**
   * @internal
   */
  export const validate = (obj: UpdateListingOutput, path: string = ""): __ValidationFailure[] => {
    function getMemberValidator<T extends keyof typeof memberValidators>(member: T): NonNullable<typeof memberValidators[T]> {
      if (memberValidators[member] === undefined) {
        switch (member) {
          case "listing": {
            memberValidators["listing"] = new __CompositeStructureValidator<ListingRecord>(
              new __CompositeValidator<ListingRecord>([
                new __RequiredValidator(),
              ]),
              ListingRecord.validate
            );
            break;
          }
        }
      }
      return memberValidators[member]!!;
    }
    return [
      ...getMemberValidator("listing").validate(obj.listing, `${path}/listing`),
    ];
  }
}
