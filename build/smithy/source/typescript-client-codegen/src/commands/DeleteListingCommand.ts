// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type { AirbnbServiceClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes } from "../AirbnbServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { DeleteListingInput } from "../models/models_0";
import { DeleteListing$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link DeleteListingCommand}.
 */
export interface DeleteListingCommandInput extends DeleteListingInput {}
/**
 * @public
 *
 * The output of {@link DeleteListingCommand}.
 */
export interface DeleteListingCommandOutput extends __MetadataBearer {}

/**
 * @public
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirbnbServiceClient, DeleteListingCommand } from "@airbnb/local-client"; // ES Modules import
 * // const { AirbnbServiceClient, DeleteListingCommand } = require("@airbnb/local-client"); // CommonJS import
 * // import type { AirbnbServiceClientConfig } from "@airbnb/local-client";
 * const config = {}; // type is AirbnbServiceClientConfig
 * const client = new AirbnbServiceClient(config);
 * const input = { // DeleteListingInput
 *   listingId: "STRING_VALUE", // required
 * };
 * const command = new DeleteListingCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteListingCommandInput - {@link DeleteListingCommandInput}
 * @returns {@link DeleteListingCommandOutput}
 * @see {@link DeleteListingCommandInput} for command's `input` shape.
 * @see {@link DeleteListingCommandOutput} for command's `response` shape.
 * @see {@link AirbnbServiceClientResolvedConfig | config} for AirbnbServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *
 * @throws {@link AirbnbServiceServiceException}
 * <p>Base exception class for all service exceptions from AirbnbService service.</p>
 *
 *
 */
export class DeleteListingCommand extends $Command
  .classBuilder<
    DeleteListingCommandInput,
    DeleteListingCommandOutput,
    AirbnbServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: AirbnbServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("AirbnbService", "DeleteListing", {})
  .n("AirbnbServiceClient", "DeleteListingCommand")
  .sc(DeleteListing$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteListingInput;
      output: {};
    };
    sdk: {
      input: DeleteListingCommandInput;
      output: DeleteListingCommandOutput;
    };
  };
}
