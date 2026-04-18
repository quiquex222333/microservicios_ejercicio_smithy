// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type { AirbnbServiceClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "../AirbnbServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { CreateListingInput, CreateListingOutput } from "../models/models_0";
import { CreateListing$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link CreateListingCommand}.
 */
export interface CreateListingCommandInput extends CreateListingInput {}
/**
 * @public
 *
 * The output of {@link CreateListingCommand}.
 */
export interface CreateListingCommandOutput extends CreateListingOutput, __MetadataBearer {}

/**
 * @public
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirbnbServiceClient, CreateListingCommand } from "@airbnb/local-client"; // ES Modules import
 * // const { AirbnbServiceClient, CreateListingCommand } = require("@airbnb/local-client"); // CommonJS import
 * // import type { AirbnbServiceClientConfig } from "@airbnb/local-client";
 * const config = {}; // type is AirbnbServiceClientConfig
 * const client = new AirbnbServiceClient(config);
 * const input = { // CreateListingInput
 *   hostId: "STRING_VALUE", // required
 *   title: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   city: "STRING_VALUE", // required
 *   country: "STRING_VALUE", // required
 *   pricePerNight: Number("double"), // required
 *   availableFrom: "STRING_VALUE",
 *   availableTo: "STRING_VALUE",
 * };
 * const command = new CreateListingCommand(input);
 * const response = await client.send(command);
 * // { // CreateListingOutput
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
 * @param CreateListingCommandInput - {@link CreateListingCommandInput}
 * @returns {@link CreateListingCommandOutput}
 * @see {@link CreateListingCommandInput} for command's `input` shape.
 * @see {@link CreateListingCommandOutput} for command's `response` shape.
 * @see {@link AirbnbServiceClientResolvedConfig | config} for AirbnbServiceClient's `config` shape.
 *
 * @throws {@link ValidationError} (client fault)
 *
 * @throws {@link AirbnbServiceServiceException}
 * <p>Base exception class for all service exceptions from AirbnbService service.</p>
 *
 *
 */
export class CreateListingCommand extends $Command
  .classBuilder<
    CreateListingCommandInput,
    CreateListingCommandOutput,
    AirbnbServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: AirbnbServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("AirbnbService", "CreateListing", {})
  .n("AirbnbServiceClient", "CreateListingCommand")
  .sc(CreateListing$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateListingInput;
      output: CreateListingOutput;
    };
    sdk: {
      input: CreateListingCommandInput;
      output: CreateListingCommandOutput;
    };
  };
}
