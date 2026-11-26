// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { OrderManagementConfiguration } from "../../configuration/orderManagementConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/logistics/client/index.js";
import {
  cancelShipment,
  createFromShippingQuote,
  downloadLabelFile,
  getShipment,
  createShippingQuote,
  getShippingQuote,
  type CancelShipmentData,
  type CreateFromShippingQuoteData,
  type DownloadLabelFileData,
  type GetShipmentData,
  type CreateShippingQuoteData,
  type GetShippingQuoteData,
} from "../../generated/logistics/index.js";

/** Typed logistics REST wrapper. One method per operationId over the generated hey-api client. */
export class LogisticsClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OrderManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.logisticsBaseUrl ?? "https://api.ebay.com/sell/logistics/v1_beta";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async cancelShipment(
    shipmentId: NonNullable<CancelShipmentData["path"]>["shipmentId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      cancelShipment({
        client: this.client,
        throwOnError: true,
        path: { shipmentId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createFromShippingQuote(
    body: CreateFromShippingQuoteData["body"],
    xEbayCMarketplaceId: NonNullable<CreateFromShippingQuoteData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createFromShippingQuote({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async downloadLabelFile(
    shipmentId: NonNullable<DownloadLabelFileData["path"]>["shipmentId"],
    accept: NonNullable<DownloadLabelFileData["headers"]>["Accept"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      downloadLabelFile({
        client: this.client,
        throwOnError: true,
        path: { shipmentId },
        headers: { ...this.headers(accessToken, requestOptions), "Accept": accept },
      })
    );
  }

  async getShipment(
    shipmentId: NonNullable<GetShipmentData["path"]>["shipmentId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShipment({
        client: this.client,
        throwOnError: true,
        path: { shipmentId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createShippingQuote(
    body: CreateShippingQuoteData["body"],
    xEbayCMarketplaceId: NonNullable<CreateShippingQuoteData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createShippingQuote({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getShippingQuote(
    shippingQuoteId: NonNullable<GetShippingQuoteData["path"]>["shippingQuoteId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingQuote({
        client: this.client,
        throwOnError: true,
        path: { shippingQuoteId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }
}
