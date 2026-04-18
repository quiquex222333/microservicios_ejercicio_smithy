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

import { NotFoundError, ValidationError } from "../../models/errors";
import { UpdateListingInput, UpdateListingOutput } from "../../models/models_0";
import {
  deserializeUpdateListingRequest,
  serializeFrameworkException,
  serializeNotFoundErrorError,
  serializeUpdateListingResponse,
  serializeValidationErrorError,
} from "../../protocols/Aws_restJson1";
import { AirbnbServiceService } from "../AirbnbServiceService";

export type UpdateListing<Context> = __Operation<UpdateListingServerInput, UpdateListingServerOutput, Context>

export interface UpdateListingServerInput extends UpdateListingInput {}
export namespace UpdateListingServerInput {
  /**
   * @internal
   */
  export const validate: (obj: Parameters<typeof UpdateListingInput.validate>[0]) => __ValidationFailure[] = UpdateListingInput.validate;
}
export interface UpdateListingServerOutput extends UpdateListingOutput {}

export type UpdateListingErrors = NotFoundError | ValidationError

export class UpdateListingSerializer implements __OperationSerializer<AirbnbServiceService<any>, "UpdateListing", UpdateListingErrors> {
  serialize = serializeUpdateListingResponse;
  deserialize = deserializeUpdateListingRequest;

  isOperationError(error: any): error is UpdateListingErrors {
    const names: UpdateListingErrors['name'][] = ["NotFoundError", "ValidationError"];
    return names.includes(error.name);
  };

  serializeError(error: UpdateListingErrors, ctx: ServerSerdeContext): Promise<__HttpResponse> {
    switch (error.name) {
      case "NotFoundError": {
        return serializeNotFoundErrorError(error, ctx);
      }
      case "ValidationError": {
        return serializeValidationErrorError(error, ctx);
      }
      default: {
        throw error;
      }
    }
  }

}

export const getUpdateListingHandler = <Context>(operation: __Operation<UpdateListingServerInput, UpdateListingServerOutput, Context>, customizer: __ValidationCustomizer<"UpdateListing">): __ServiceHandler<Context, __HttpRequest, __HttpResponse> => {
  const mux = new httpbinding.HttpBindingMux<"AirbnbService", "UpdateListing">([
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
  return new UpdateListingHandler(operation, mux, new UpdateListingSerializer(), serializeFrameworkException, customizer);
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
export class UpdateListingHandler<Context> implements __ServiceHandler<Context> {
  private readonly operation: __Operation<UpdateListingServerInput, UpdateListingServerOutput, Context>;
  private readonly mux: __Mux<"AirbnbService", "UpdateListing">;
  private readonly serializer: __OperationSerializer<AirbnbServiceService<Context>, "UpdateListing", UpdateListingErrors>;
  private readonly serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>;
  private readonly validationCustomizer: __ValidationCustomizer<"UpdateListing">;
  /**
   * Construct a UpdateListing handler.
   * @param operation The {@link __Operation} implementation that supplies the business logic for UpdateListing
   * @param mux The {@link __Mux} that verifies which service and operation are being invoked by a given {@link __HttpRequest}
   * @param serializer An {@link __OperationSerializer} for UpdateListing that
   *                   handles deserialization of requests and serialization of responses
   * @param serializeFrameworkException A function that can serialize {@link __SmithyFrameworkException}s
   * @param validationCustomizer A {@link __ValidationCustomizer} for turning validation failures into {@link __SmithyFrameworkException}s
   */
  constructor(
    operation: __Operation<UpdateListingServerInput, UpdateListingServerOutput, Context>,
    mux: __Mux<"AirbnbService", "UpdateListing">,
    serializer: __OperationSerializer<AirbnbServiceService<Context>, "UpdateListing", UpdateListingErrors>,
    serializeFrameworkException: (e: __SmithyFrameworkException, ctx: __ServerSerdeContext) => Promise<__HttpResponse>,
    validationCustomizer: __ValidationCustomizer<"UpdateListing">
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
      console.log('Received a request that did not match com.airbnb#AirbnbService.UpdateListing. This indicates a misconfiguration.');
      return this.serializeFrameworkException(new __InternalFailureException(), serdeContextBase);
    }
    return handle(request, context, "UpdateListing", this.serializer, this.operation, this.serializeFrameworkException, UpdateListingServerInput.validate, this.validationCustomizer);
  }
}
