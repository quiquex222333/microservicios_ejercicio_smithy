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
  ServerSerdeContext,
  ServerSerdeContext as __ServerSerdeContext,
  ServiceException as __BaseException,
  ServiceException as __ServiceException,
  ServiceHandler as __ServiceHandler,
  SmithyFrameworkException as __SmithyFrameworkException,
  ValidationCustomizer as __ValidationCustomizer,
  ValidationFailure as __ValidationFailure,
} from "@aws-smithy/server-common";
import { NodeHttpHandler, streamCollector } from "@smithy/node-http-handler";
import { HttpRequest as __HttpRequest, HttpResponse as __HttpResponse } from "@smithy/protocol-http";
import { fromBase64, toBase64 } from "@smithy/util-base64";
import { fromUtf8, toUtf8 } from "@smithy/util-utf8";

import { NotFoundError } from "../../models/errors";
import { DeleteListingInput } from "../../models/models_0";
import {
  deserializeDeleteListingRequest,
  serializeDeleteListingResponse,
  serializeFrameworkException,
  serializeNotFoundErrorError,
} from "../../protocols/Aws_restJson1";
import { AirbnbServiceService } from "../AirbnbServiceService";

export type DeleteListing<Context> = __Operation<DeleteListingServerInput, DeleteListingServerOutput, Context>

export interface DeleteListingServerInput extends DeleteListingInput {}
export namespace DeleteListingServerInput {
  /**
   * @internal
   */
  export const validate: (obj: Parameters<typeof DeleteListingInput.validate>[0]) => __ValidationFailure[] = DeleteListingInput.validate;
}
export interface DeleteListingServerOutput {}

export type DeleteListingErrors = NotFoundError

export class DeleteListingSerializer implements __OperationSerializer<AirbnbServiceService<any>, "DeleteListing", DeleteListingErrors> {
  serialize = serializeDeleteListingResponse;
  deserialize = deserializeDeleteListingRequest;

  isOperationError(error: any): error is DeleteListingErrors {
    const names: DeleteListingErrors['name'][] = ["NotFoundError"];
    return names.includes(error.name);
  };

  serializeError(error: DeleteListingErrors, ctx: ServerSerdeContext): Promise<__HttpResponse> {
    switch (error.name) {
      case "NotFoundError": {
        return serializeNotFoundErrorError(error, ctx);
      }
      default: {
        throw error;
      }
    }
  }

}

export const getDeleteListingHandler = <Context>(operation: __Operation<DeleteListingServerInput, DeleteListingServerOutput, Context>, customizer: __ValidationCustomizer<"DeleteListing">): __ServiceHandler<Context, __HttpRequest, __HttpResponse> => {
  const mux = new httpbinding.HttpBindingMux<"AirbnbService", "DeleteListing">([
    new httpbinding.UriSpec<"AirbnbService", "DeleteListing">(
      'DELETE',
      [
        { type: 'path_literal', value: "listings" },
        { type: 'path' },
      ],
      [
      ],
      { service: "AirbnbService", operation: "DeleteListing" }),
  ]);
  return new DeleteListingHandler(operation, mux, new DeleteListingSerializer(), serializeFrameworkException, customizer);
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
export class DeleteListingHandler<Context> implements __ServiceHandler<Context> {
  private readonly operation: __Operation<DeleteListingServerInput, DeleteListingServerOutput, Context>;
  private readonly mux: __Mux<"AirbnbService", "DeleteListing">;
  private readonly serializer: __OperationSerializer<AirbnbServiceService<Context>, "DeleteListing", DeleteListingErrors>;
  private readonly serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>;
  private readonly validationCustomizer: __ValidationCustomizer<"DeleteListing">;
  /**
   * Construct a DeleteListing handler.
   * @param operation The {@link __Operation} implementation that supplies the business logic for DeleteListing
   * @param mux The {@link __Mux} that verifies which service and operation are being invoked by a given {@link __HttpRequest}
   * @param serializer An {@link __OperationSerializer} for DeleteListing that
   *                   handles deserialization of requests and serialization of responses
   * @param serializeFrameworkException A function that can serialize {@link __SmithyFrameworkException}s
   * @param validationCustomizer A {@link __ValidationCustomizer} for turning validation failures into {@link __SmithyFrameworkException}s
   */
  constructor(
    operation: __Operation<DeleteListingServerInput, DeleteListingServerOutput, Context>,
    mux: __Mux<"AirbnbService", "DeleteListing">,
    serializer: __OperationSerializer<AirbnbServiceService<Context>, "DeleteListing", DeleteListingErrors>,
    serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>,
    validationCustomizer: __ValidationCustomizer<"DeleteListing">
  ) {
    this.operation = operation;
    this.mux = mux;
    this.serializer = serializer;
    this.serializeFrameworkException = serializeFrameworkException;
    this.validationCustomizer = validationCustomizer;
  }
  async handle(request: __HttpRequest, context: Context): Promise<__HttpResponse> {
    const target = this.mux.match(request);
    if (target === undefined) {
      console.log('Received a request that did not match com.airbnb#AirbnbService.DeleteListing. This indicates a misconfiguration.');
      return this.serializeFrameworkException(new __InternalFailureException(), serdeContextBase);
    }
    return handle(request, context, "DeleteListing", this.serializer, this.operation, this.serializeFrameworkException, DeleteListingServerInput.validate, this.validationCustomizer);
  }
}
