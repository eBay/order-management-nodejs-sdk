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

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
import { FulfillmentClient, LogisticsClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { OrderManagementConfiguration } from "./configuration/orderManagementConfiguration.js";
import { DynamicGraphQLClient } from "./clients/graphql/dynamicGraphQLClient.js";
import { OrderManagementGraphQLClient } from "./clients/graphql/orderManagementGraphQLClient.js";

const DEFAULT_CONFIG: Required<OrderManagementConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  fulfillmentBaseUrl: "https://apiz.ebay.com/sell/fulfillment/v1",
  logisticsBaseUrl: "https://api.ebay.com/sell/logistics/v1_beta",
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

/** Main facade for the Order Management SDK. */
export class OrderManagementClient {
  readonly fulfillment: FulfillmentClient;
  readonly logistics: LogisticsClient;
  readonly graphql: OrderManagementGraphQLClient;

  constructor(config?: OrderManagementConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<OrderManagementConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    assertTrustedUrl(merged.fulfillmentBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.logisticsBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.graphQLBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.fulfillment = new FulfillmentClient(merged, auth);
    this.logistics = new LogisticsClient(merged, auth);
    this.graphql = new OrderManagementGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
