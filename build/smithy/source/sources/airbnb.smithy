$version: "2"

namespace com.airbnb

use aws.protocols#restJson1
use smithy.api#error
use smithy.api#http
use smithy.api#httpError
use smithy.api#httpLabel
use smithy.api#idempotent
use smithy.api#readonly
use smithy.api#required
use smithy.api#title

@title("Airbnb Listings Local API")
@restJson1
service AirbnbService {
    version: "2026-04-18"
    resources: [Listing]
}

resource Listing {
    identifiers: { listingId: ListingId }
    create: CreateListing
    read: GetListing
    update: UpdateListing
    delete: DeleteListing
    list: ListListings
}

@http(method: "POST", uri: "/listings", code: 201)
operation CreateListing {
    input: CreateListingInput
    output: CreateListingOutput
    errors: [ValidationError]
}

structure CreateListingInput {
    @required
    hostId: HostId

    @required
    title: Title

    description: Description

    @required
    city: City

    @required
    country: Country

    @required
    pricePerNight: PricePerNight

    availableFrom: DateTimeString
    availableTo: DateTimeString
}

structure CreateListingOutput {
    @required
    listing: ListingRecord
}

@readonly
@http(method: "GET", uri: "/listings/{listingId}", code: 200)
operation GetListing {
    input: GetListingInput
    output: GetListingOutput
    errors: [NotFoundError]
}

structure GetListingInput {
    @required
    @httpLabel
    listingId: ListingId
}

structure GetListingOutput {
    @required
    listing: ListingRecord
}

@readonly
@http(method: "GET", uri: "/listings", code: 200)
operation ListListings {
    output: ListListingsOutput
}

structure ListListingsOutput {
    @required
    items: ListingSummaries
}

list ListingSummaries {
    member: ListingRecord
}

@idempotent
@http(method: "PUT", uri: "/listings/{listingId}", code: 200)
operation UpdateListing {
    input: UpdateListingInput
    output: UpdateListingOutput
    errors: [NotFoundError, ValidationError]
}

structure UpdateListingInput {
    @required
    @httpLabel
    listingId: ListingId

    hostId: HostId
    title: Title
    description: Description
    city: City
    country: Country
    pricePerNight: PricePerNight
    availableFrom: DateTimeString
    availableTo: DateTimeString
}

structure UpdateListingOutput {
    @required
    listing: ListingRecord
}

@idempotent
@http(method: "DELETE", uri: "/listings/{listingId}", code: 204)
operation DeleteListing {
    input: DeleteListingInput
    errors: [NotFoundError]
}

structure DeleteListingInput {
    @required
    @httpLabel
    listingId: ListingId
}

structure ListingRecord {
    @required
    listingId: ListingId

    @required
    hostId: HostId

    @required
    title: Title

    description: Description

    @required
    city: City

    @required
    country: Country

    @required
    pricePerNight: PricePerNight

    availableFrom: DateTimeString
    availableTo: DateTimeString

    @required
    createdAt: DateTimeString

    @required
    updatedAt: DateTimeString
}

string ListingId
string HostId
string Title
string Description
string City
string Country
double PricePerNight
string DateTimeString

@error("client")
@httpError(400)
structure ValidationError {
    message: String
}

@error("client")
@httpError(404)
structure NotFoundError {
    message: String
}
