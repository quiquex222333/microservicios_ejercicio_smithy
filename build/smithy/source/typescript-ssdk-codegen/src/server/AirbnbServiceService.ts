// smithy-typescript generated code
import {
  httpbinding,
  InternalFailureException as __InternalFailureException,
  isFrameworkException as __isFrameworkException,
  Mux as __Mux,
  Operation as __Operation,
  OperationInput as __OperationInput,
  OperationOutput as __OperationOutput,
  OperationSerializer as __OperationSerializer,
  SerializationException as __SerializationException,
  ServerSerdeContext as __ServerSerdeContext,
  ServiceException as __ServiceException,
  ServiceHandler as __ServiceHandler,
  SmithyFrameworkException as __SmithyFrameworkException,
  UnknownOperationException as __UnknownOperationException,
  ValidationCustomizer as __ValidationCustomizer,
  ValidationFailure as __ValidationFailure,
} from "@aws-smithy/server-common";
import { NodeHttpHandler, streamCollector } from "@smithy/node-http-handler";
import { HttpRequest as __HttpRequest, HttpResponse as __HttpResponse } from "@smithy/protocol-http";
import { fromBase64, toBase64 } from "@smithy/util-base64";
import { fromUtf8, toUtf8 } from "@smithy/util-utf8";

import { serializeFrameworkException } from "../protocols/Aws_restJson1";
import { CreateListing, CreateListingSerializer, CreateListingServerInput } from "./operations/CreateListing";
import { DeleteListing, DeleteListingSerializer, DeleteListingServerInput } from "./operations/DeleteListing";
import { GetListing, GetListingSerializer, GetListingServerInput } from "./operations/GetListing";
import { ListListings, ListListingsSerializer, ListListingsServerInput } from "./operations/ListListings";
import { UpdateListing, UpdateListingSerializer, UpdateListingServerInput } from "./operations/UpdateListing";

export type AirbnbServiceServiceOperations = "CreateListing" | "DeleteListing" | "GetListing" | "ListListings" | "UpdateListing";
export interface AirbnbServiceService<Context> {
  CreateListing: CreateListing<Context>
  DeleteListing: DeleteListing<Context>
  GetListing: GetListing<Context>
  ListListings: ListListings<Context>
  UpdateListing: UpdateListing<Context>
}
const serdeContextBase = {
  base64Encoder: toBase64,
  base64Decoder: fromBase64,
  utf8Encoder: toUtf8,
  utf8Decoder: fromUtf8,
  streamCollector: streamCollector,
  requestHandler: new NodeHttpHandler(),
  disableHostPrefix: true
};
async function handle<S, O extends keyof S & string, Context>(
  request: __HttpRequest,
  context: Context,
  operationName: O,
  serializer: __OperationSerializer<S, O, __ServiceException>,
  operation: __Operation<__OperationInput<S[O]>, __OperationOutput<S[O]>, Context>,
  serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>,
  validationFn: (input: __OperationInput<S[O]>) => __ValidationFailure[],
  validationCustomizer: __ValidationCustomizer<O>
): Promise<__HttpResponse> {
  let input;
  try {
    input = await serializer.deserialize(request, {
      endpoint: () => Promise.resolve(request), ...serdeContextBase
    });
  } catch (error: unknown) {
    if (__isFrameworkException(error)) {
      return serializeFrameworkException(error, serdeContextBase);
    };
    return serializeFrameworkException(new __SerializationException(), serdeContextBase);
  }
  try {
    let validationFailures = validationFn(input);
    if (validationFailures && validationFailures.length > 0) {
      let validationException = validationCustomizer({ operation: operationName }, validationFailures);
      if (validationException) {
        return serializer.serializeError(validationException, serdeContextBase);
      }
    }
    let output = await operation(input, context);
    return serializer.serialize(output, serdeContextBase);
  } catch(error: unknown) {
    if (serializer.isOperationError(error)) {
      return serializer.serializeError(error, serdeContextBase);
    }
    console.log('Received an unexpected error', error);
    return serializeFrameworkException(new __InternalFailureException(), serdeContextBase);
  }
}
export class AirbnbServiceServiceHandler<Context> implements __ServiceHandler<Context> {
  private readonly service: AirbnbServiceService<Context>;
  private readonly mux: __Mux<"AirbnbService", AirbnbServiceServiceOperations>;
  private readonly serializerFactory: <T extends AirbnbServiceServiceOperations>(operation: T) => __OperationSerializer<AirbnbServiceService<Context>, T, __ServiceException>;
  private readonly serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>;
  private readonly validationCustomizer: __ValidationCustomizer<AirbnbServiceServiceOperations>;
  /**
   * Construct a AirbnbServiceService handler.
   * @param service The {@link AirbnbServiceService} implementation that supplies the business logic for AirbnbServiceService
   * @param mux The {@link __Mux} that determines which service and operation are being invoked by a given {@link __HttpRequest}
   * @param serializerFactory A factory for an {@link __OperationSerializer} for each operation in AirbnbServiceService that
   *                          handles deserialization of requests and serialization of responses
   * @param serializeFrameworkException A function that can serialize {@link __SmithyFrameworkException}s
   * @param validationCustomizer A {@link __ValidationCustomizer} for turning validation failures into {@link __SmithyFrameworkException}s
   */
  constructor(
    service: AirbnbServiceService<Context>,
    mux: __Mux<"AirbnbService", AirbnbServiceServiceOperations>,
    serializerFactory:<T extends AirbnbServiceServiceOperations>(op: T) => __OperationSerializer<AirbnbServiceService<Context>, T, __ServiceException>,
    serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>,
    validationCustomizer: __ValidationCustomizer<AirbnbServiceServiceOperations>
  ) {
    this.service = service;
    this.mux = mux;
    this.serializerFactory = serializerFactory;
    this.serializeFrameworkException = serializeFrameworkException;
    this.validationCustomizer = validationCustomizer;
  }
  async handle(request: __HttpRequest, context: Context): Promise<__HttpResponse> {
    const target = this.mux.match(request);
    if (target === undefined) {
      return this.serializeFrameworkException(new __UnknownOperationException(), serdeContextBase);
    }
    switch (target.operation) {
      case "CreateListing" : {
        return handle(request, context, "CreateListing", this.serializerFactory("CreateListing"), this.service.CreateListing, this.serializeFrameworkException, CreateListingServerInput.validate, this.validationCustomizer);
      }
      case "DeleteListing" : {
        return handle(request, context, "DeleteListing", this.serializerFactory("DeleteListing"), this.service.DeleteListing, this.serializeFrameworkException, DeleteListingServerInput.validate, this.validationCustomizer);
      }
      case "GetListing" : {
        return handle(request, context, "GetListing", this.serializerFactory("GetListing"), this.service.GetListing, this.serializeFrameworkException, GetListingServerInput.validate, this.validationCustomizer);
      }
      case "ListListings" : {
        return handle(request, context, "ListListings", this.serializerFactory("ListListings"), this.service.ListListings, this.serializeFrameworkException, ListListingsServerInput.validate, this.validationCustomizer);
      }
      case "UpdateListing" : {
        return handle(request, context, "UpdateListing", this.serializerFactory("UpdateListing"), this.service.UpdateListing, this.serializeFrameworkException, UpdateListingServerInput.validate, this.validationCustomizer);
      }
    }
  }
}

export const getAirbnbServiceServiceHandler = <Context>(service: AirbnbServiceService<Context>, customizer: __ValidationCustomizer<AirbnbServiceServiceOperations>): __ServiceHandler<Context, __HttpRequest, __HttpResponse> => {
  const mux = new httpbinding.HttpBindingMux<"AirbnbService", keyof AirbnbServiceService<Context>>([
    new httpbinding.UriSpec<"AirbnbService", "CreateListing">(
      'POST',
      [
        { type: 'path_literal', value: "listings" },
      ],
      [
      ],
      { service: "AirbnbService", operation: "CreateListing" }),
    new httpbinding.UriSpec<"AirbnbService", "DeleteListing">(
      'DELETE',
      [
        { type: 'path_literal', value: "listings" },
        { type: 'path' },
      ],
      [
      ],
      { service: "AirbnbService", operation: "DeleteListing" }),
    new httpbinding.UriSpec<"AirbnbService", "GetListing">(
      'GET',
      [
        { type: 'path_literal', value: "listings" },
        { type: 'path' },
      ],
      [
      ],
      { service: "AirbnbService", operation: "GetListing" }),
    new httpbinding.UriSpec<"AirbnbService", "ListListings">(
      'GET',
      [
        { type: 'path_literal', value: "listings" },
      ],
      [
      ],
      { service: "AirbnbService", operation: "ListListings" }),
    new httpbinding.UriSpec<"AirbnbService", "UpdateListing">(
      'PUT',
      [
        { type: 'path_literal', value: "listings" },
        { type: 'path' },
      ],
      [
      ],
      { service: "AirbnbService", operation: "UpdateListing" }),
  ]);
  const serFn: (op: AirbnbServiceServiceOperations) => __OperationSerializer<AirbnbServiceService<Context>, AirbnbServiceServiceOperations, __ServiceException> = (op) => {
    switch (op) {
      case "CreateListing": return new CreateListingSerializer();
      case "DeleteListing": return new DeleteListingSerializer();
      case "GetListing": return new GetListingSerializer();
      case "ListListings": return new ListListingsSerializer();
      case "UpdateListing": return new UpdateListingSerializer();
    }
  };
  return new AirbnbServiceServiceHandler(service, mux, serFn, serializeFrameworkException, customizer);
}
