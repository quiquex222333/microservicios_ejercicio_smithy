// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/smithy-client";
import type { HttpHandlerOptions as __HttpHandlerOptions } from "@smithy/types";

import { AirbnbServiceClient } from "./AirbnbServiceClient";
import {
  CreateListingCommand,
  CreateListingCommandInput,
  CreateListingCommandOutput,
} from "./commands/CreateListingCommand";
import {
  DeleteListingCommand,
  DeleteListingCommandInput,
  DeleteListingCommandOutput,
} from "./commands/DeleteListingCommand";
import { GetListingCommand, GetListingCommandInput, GetListingCommandOutput } from "./commands/GetListingCommand";
import {
  ListListingsCommand,
  ListListingsCommandInput,
  ListListingsCommandOutput,
} from "./commands/ListListingsCommand";
import {
  UpdateListingCommand,
  UpdateListingCommandInput,
  UpdateListingCommandOutput,
} from "./commands/UpdateListingCommand";

const commands = {
  CreateListingCommand,
  DeleteListingCommand,
  GetListingCommand,
  ListListingsCommand,
  UpdateListingCommand,
};

export interface AirbnbService {
  /**
   * @see {@link CreateListingCommand}
   */
  createListing(
    args: CreateListingCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreateListingCommandOutput>;
  createListing(
    args: CreateListingCommandInput,
    cb: (err: any, data?: CreateListingCommandOutput) => void
  ): void;
  createListing(
    args: CreateListingCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateListingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteListingCommand}
   */
  deleteListing(
    args: DeleteListingCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteListingCommandOutput>;
  deleteListing(
    args: DeleteListingCommandInput,
    cb: (err: any, data?: DeleteListingCommandOutput) => void
  ): void;
  deleteListing(
    args: DeleteListingCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteListingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetListingCommand}
   */
  getListing(
    args: GetListingCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetListingCommandOutput>;
  getListing(
    args: GetListingCommandInput,
    cb: (err: any, data?: GetListingCommandOutput) => void
  ): void;
  getListing(
    args: GetListingCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetListingCommandOutput) => void
  ): void;

  /**
   * @see {@link ListListingsCommand}
   */
  listListings(): Promise<ListListingsCommandOutput>;
  listListings(
    args: ListListingsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListListingsCommandOutput>;
  listListings(
    args: ListListingsCommandInput,
    cb: (err: any, data?: ListListingsCommandOutput) => void
  ): void;
  listListings(
    args: ListListingsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListListingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateListingCommand}
   */
  updateListing(
    args: UpdateListingCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateListingCommandOutput>;
  updateListing(
    args: UpdateListingCommandInput,
    cb: (err: any, data?: UpdateListingCommandOutput) => void
  ): void;
  updateListing(
    args: UpdateListingCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateListingCommandOutput) => void
  ): void;
}

/**
 * @public
 */
export class AirbnbService extends AirbnbServiceClient implements AirbnbService {}
createAggregatedClient(commands, AirbnbService);
