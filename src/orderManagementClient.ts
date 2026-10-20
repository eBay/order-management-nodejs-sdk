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

import { DEFAULT_ALLOWED_HOSTS } from "./configuration/allowedHosts.js";
import { FulfillmentClient, LogisticsClient, PostOrderApiClient } from "./clients/rest/index.js";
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
  postOrderApiBaseUrl: "https://api.ebay.com/post-order/v2",
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`URL must use https: ${url}`);
  }
  const host = parsed.hostname;
  if (!allowedHosts.includes(host)) {
    throw new Error(`Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`);
  }
}

/** Main facade for the Order Management SDK. */
export class OrderManagementClient {
  readonly fulfillment: FulfillmentClient;
  readonly logistics: LogisticsClient;
  readonly postOrderApi: PostOrderApiClient;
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
    const allowedHosts = [...DEFAULT_ALLOWED_HOSTS, ...merged.allowedHosts];
    validateUrl(merged.fulfillmentBaseUrl, allowedHosts);
    validateUrl(merged.logisticsBaseUrl, allowedHosts);
    validateUrl(merged.postOrderApiBaseUrl, allowedHosts);
    validateUrl(merged.graphQLBaseUrl, allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.fulfillment = new FulfillmentClient(merged, auth);
    this.logistics = new LogisticsClient(merged, auth);
    this.postOrderApi = new PostOrderApiClient(merged, auth);
    this.graphql = new OrderManagementGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
