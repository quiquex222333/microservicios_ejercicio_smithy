// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type { AirbnbServiceClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "../AirbnbServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { UpdateListingInput, UpdateListingOutput } from "../models/models_0";
import { UpdateListing$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link UpdateListingCommand}.
 */
export interface UpdateListingCommandInput extends UpdateListingInput {}
/**
 * @public
 *
 * The output of {@link UpdateListingCommand}.
 */
export interface UpdateListingCommandOutput extends UpdateListingOutput, __MetadataBearer {}

/**
 * @public
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirbnbServiceClient, UpdateListingCommand } from "@airbnb/local-client"; // ES Modules import
 * // const { AirbnbServiceClient, UpdateListingCommand } = require("@airbnb/local-client"); // CommonJS import
 * // import type { AirbnbServiceClientConfig } from "@airbnb/local-client";
 * const config = {}; // type is AirbnbServiceClientConfig
 * const client = new AirbnbServiceClient(config);
 * const input = { // UpdateListingInput
 *   listingId: "STRING_VALUE", // required
 *   hostId: "STRING_VALUE",
 *   title: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   city: "STRING_VALUE",
 *   country: "STRING_VALUE",
 *   pricePerNight: Number("double"),
 *   availableFrom: "STRING_VALUE",
 *   availableTo: "STRING_VALUE",
 * };
 * const command = new UpdateListingCommand(input);
 * const response = await client.send(command);
 * // { // UpdateListingOutput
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
 * @param UpdateListingCommandInput - {@link UpdateListingCommandInput}
 * @returns {@link UpdateListingCommandOutput}
 * @see {@link UpdateListingCommandInput} for command's `input` shape.
 * @see {@link UpdateListingCommandOutput} for command's `response` shape.
 * @see {@link AirbnbServiceClientResolvedConfig | config} for AirbnbServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *
 * @throws {@link ValidationError} (client fault)
 *
 * @throws {@link AirbnbServiceServiceException}
 * <p>Base exception class for all service exceptions from AirbnbService service.</p>
 *
 *
 */
export class UpdateListingCommand extends $Command
  .classBuilder<
    UpdateListingCommandInput,
    UpdateListingCommandOutput,
    AirbnbServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: AirbnbServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("AirbnbService", "UpdateListing", {})
  .n("AirbnbServiceClient", "UpdateListingCommand")
  .sc(UpdateListing$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateListingInput;
      output: UpdateListingOutput;
    };
    sdk: {
      input: UpdateListingCommandInput;
      output: UpdateListingCommandOutput;
    };
  };
}
