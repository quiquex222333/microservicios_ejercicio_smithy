// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type { AirbnbServiceClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "../AirbnbServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { GetListingInput, GetListingOutput } from "../models/models_0";
import { GetListing$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetListingCommand}.
 */
export interface GetListingCommandInput extends GetListingInput {}
/**
 * @public
 *
 * The output of {@link GetListingCommand}.
 */
export interface GetListingCommandOutput extends GetListingOutput, __MetadataBearer {}

/**
 * @public
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirbnbServiceClient, GetListingCommand } from "@airbnb/local-client"; // ES Modules import
 * // const { AirbnbServiceClient, GetListingCommand } = require("@airbnb/local-client"); // CommonJS import
 * // import type { AirbnbServiceClientConfig } from "@airbnb/local-client";
 * const config = {}; // type is AirbnbServiceClientConfig
 * const client = new AirbnbServiceClient(config);
 * const input = { // GetListingInput
 *   listingId: "STRING_VALUE", // required
 * };
 * const command = new GetListingCommand(input);
 * const response = await client.send(command);
 * // { // GetListingOutput
 * //   listing: { // ListingRecord
 * //     listingId: "STRING_VALUE", // required
 * //     hostId: "STRING_VALUE", // required
 * //     title: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     city: "STRING_VALUE", // required
 * //     country: "STRING_VALUE", // required
 * //     pricePerNight: Number("double"), // required
 * //     availableFrom: "STRING_VALUE",
 * //     availableTo: "STRING_VALUE",
 * //     createdAt: "STRING_VALUE", // required
 * //     updatedAt: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetListingCommandInput - {@link GetListingCommandInput}
 * @returns {@link GetListingCommandOutput}
 * @see {@link GetListingCommandInput} for command's `input` shape.
 * @see {@link GetListingCommandOutput} for command's `response` shape.
 * @see {@link AirbnbServiceClientResolvedConfig | config} for AirbnbServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *
 * @throws {@link AirbnbServiceServiceException}
 * <p>Base exception class for all service exceptions from AirbnbService service.</p>
 *
 *
 */
export class GetListingCommand extends $Command
  .classBuilder<
    GetListingCommandInput,
    GetListingCommandOutput,
    AirbnbServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: AirbnbServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("AirbnbService", "GetListing", {})
  .n("AirbnbServiceClient", "GetListingCommand")
  .sc(GetListing$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetListingInput;
      output: GetListingOutput;
    };
    sdk: {
      input: GetListingCommandInput;
      output: GetListingCommandOutput;
    };
  };
}
