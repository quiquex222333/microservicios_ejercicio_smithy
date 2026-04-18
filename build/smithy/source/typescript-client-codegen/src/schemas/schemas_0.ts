const _CL = "CreateListing";
const _CLI = "CreateListingInput";
const _CLO = "CreateListingOutput";
const _DL = "DeleteListing";
const _DLI = "DeleteListingInput";
const _GL = "GetListing";
const _GLI = "GetListingInput";
const _GLO = "GetListingOutput";
const _LL = "ListListings";
const _LLO = "ListListingsOutput";
const _LR = "ListingRecord";
const _LS = "ListingSummaries";
const _NFE = "NotFoundError";
const _UL = "UpdateListing";
const _ULI = "UpdateListingInput";
const _ULO = "UpdateListingOutput";
const _VE = "ValidationError";
const _aF = "availableFrom";
const _aT = "availableTo";
const _c = "client";
const _cA = "createdAt";
const _ci = "city";
const _co = "country";
const _d = "description";
const _e = "error";
const _h = "http";
const _hE = "httpError";
const _hI = "hostId";
const _i = "items";
const _l = "listing";
const _lI = "listingId";
const _m = "message";
const _pPN = "pricePerNight";
const _s = "smithy.ts.sdk.synthetic.com.airbnb";
const _t = "title";
const _uA = "updatedAt";
const n0 = "com.airbnb";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type { StaticErrorSchema, StaticListSchema, StaticOperationSchema, StaticStructureSchema } from "@smithy/types";

import { AirbnbServiceServiceException } from "../models/AirbnbServiceServiceException";
import { NotFoundError, ValidationError } from "../models/errors";

/* eslint no-var: 0 */
const _s_registry = TypeRegistry.for(_s);
export var AirbnbServiceServiceException$: StaticErrorSchema = [-3, _s, "AirbnbServiceServiceException", 0, [], []];
_s_registry.registerError(AirbnbServiceServiceException$, AirbnbServiceServiceException);
const n0_registry = TypeRegistry.for(n0);
export var NotFoundError$: StaticErrorSchema = [-3, n0, _NFE,
  { [_e]: _c, [_hE]: 404 },
  [_m],
  [0]
];
n0_registry.registerError(NotFoundError$, NotFoundError);
export var ValidationError$: StaticErrorSchema = [-3, n0, _VE,
  { [_e]: _c, [_hE]: 400 },
  [_m],
  [0]
];
n0_registry.registerError(ValidationError$, ValidationError);
/**
 * TypeRegistry instances containing modeled errors.
 * @internal
 *
 */
export const errorTypeRegistries = [
  _s_registry,
  n0_registry,
]
export var CreateListingInput$: StaticStructureSchema = [3, n0, _CLI,
  0,
  [_hI, _t, _ci, _co, _pPN, _d, _aF, _aT],
  [0, 0, 0, 0, 1, 0, 0, 0], 5
];
export var CreateListingOutput$: StaticStructureSchema = [3, n0, _CLO,
  0,
  [_l],
  [() => ListingRecord$], 1
];
export var DeleteListingInput$: StaticStructureSchema = [3, n0, _DLI,
  0,
  [_lI],
  [[0, 1]], 1
];
export var GetListingInput$: StaticStructureSchema = [3, n0, _GLI,
  0,
  [_lI],
  [[0, 1]], 1
];
export var GetListingOutput$: StaticStructureSchema = [3, n0, _GLO,
  0,
  [_l],
  [() => ListingRecord$], 1
];
export var ListingRecord$: StaticStructureSchema = [3, n0, _LR,
  0,
  [_lI, _hI, _t, _ci, _co, _pPN, _cA, _uA, _d, _aF, _aT],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], 8
];
export var ListListingsOutput$: StaticStructureSchema = [3, n0, _LLO,
  0,
  [_i],
  [() => ListingSummaries], 1
];
export var UpdateListingInput$: StaticStructureSchema = [3, n0, _ULI,
  0,
  [_lI, _hI, _t, _d, _ci, _co, _pPN, _aF, _aT],
  [[0, 1], 0, 0, 0, 0, 0, 1, 0, 0], 1
];
export var UpdateListingOutput$: StaticStructureSchema = [3, n0, _ULO,
  0,
  [_l],
  [() => ListingRecord$], 1
];
var __Unit = "unit" as const;
var ListingSummaries: StaticListSchema = [1, n0, _LS,
  0, () => ListingRecord$
];
export var CreateListing$: StaticOperationSchema = [9, n0, _CL,
  { [_h]: ["POST", "/listings", 201] }, () => CreateListingInput$, () => CreateListingOutput$
];
export var DeleteListing$: StaticOperationSchema = [9, n0, _DL,
  { [_h]: ["DELETE", "/listings/{listingId}", 204] }, () => DeleteListingInput$, () => __Unit
];
export var GetListing$: StaticOperationSchema = [9, n0, _GL,
  { [_h]: ["GET", "/listings/{listingId}", 200] }, () => GetListingInput$, () => GetListingOutput$
];
export var ListListings$: StaticOperationSchema = [9, n0, _LL,
  { [_h]: ["GET", "/listings", 200] }, () => __Unit, () => ListListingsOutput$
];
export var UpdateListing$: StaticOperationSchema = [9, n0, _UL,
  { [_h]: ["PUT", "/listings/{listingId}", 200] }, () => UpdateListingInput$, () => UpdateListingOutput$
];
