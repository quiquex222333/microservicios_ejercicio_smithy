// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type { AirbnbServiceClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "../AirbnbServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { ListListingsOutput } from "../models/models_0";
import { ListListings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ListListingsCommand}.
 */
export interface ListListingsCommandInput {}
/**
 * @public
 *
 * The output of {@link ListListingsCommand}.
 */
export interface ListListingsCommandOutput extends ListListingsOutput, __MetadataBearer {}

/**
 * @public
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirbnbServiceClient, ListListingsCommand } from "@airbnb/local-client"; // ES Modules import
 * // const { AirbnbServiceClient, ListListingsCommand } = require("@airbnb/local-client"); // CommonJS import
 * // import type { AirbnbServiceClientConfig } from "@airbnb/local-client";
 * const config = {}; // type is AirbnbServiceClientConfig
 * const client = new AirbnbServiceClient(config);
 * const input = {};
 * const command = new ListListingsCommand(input);
 * const response = await client.send(command);
 * // { // ListListingsOutput
 * //   items: [ // ListingSummaries // required
 * //     { // ListingRecord
 * //       listingId: "STRING_VALUE", // required
 * //       hostId: "STRING_VALUE", // required
 * //       title: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       city: "STRING_VALUE", // required
 * //       country: "STRING_VALUE", // required
 * //       pricePerNight: Number("double"), // required
 * //       availableFrom: "STRING_VALUE",
 * //       availableTo: "STRING_VALUE",
 * //       createdAt: "STRING_VALUE", // required
 * //       updatedAt: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListListingsCommandInput - {@link ListListingsCommandInput}
 * @returns {@link ListListingsCommandOutput}
 * @see {@link ListListingsCommandInput} for command's `input` shape.
 * @see {@link ListListingsCommandOutput} for command's `response` shape.
 * @see {@link AirbnbServiceClientResolvedConfig | config} for AirbnbServiceClient's `config` shape.
 *
 * @throws {@link AirbnbServiceServiceException}
 * <p>Base exception class for all service exceptions from AirbnbService service.</p>
 *
 *
 */
export class ListListingsCommand extends $Command
  .classBuilder<
    ListListingsCommandInput,
    ListListingsCommandOutput,
    AirbnbServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: AirbnbServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("AirbnbService", "ListListings", {})
  .n("AirbnbServiceClient", "ListListingsCommand")
  .sc(ListListings$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: ListListingsOutput;
    };
    sdk: {
      input: ListListingsCommandInput;
      output: ListListingsCommandOutput;
    };
  };
}
