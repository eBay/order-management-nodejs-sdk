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

const ALLOWED_HOSTS: readonly string[] = [
  "api.ebay.com",
  "api.sandbox.ebay.com",
  "apim.ebay.com",
  "apim.sandbox.ebay.com",
  "apiz.ebay.com",
  "apiz.sandbox.ebay.com",
  "graphqlapi.sandbox.ebay.com",
];

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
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
    const merged: Required<OrderManagementConfiguration> = { ...DEFAULT_CONFIG, ...config };
    const allowedHosts = [...ALLOWED_HOSTS, ...merged.allowedHosts];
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

  /**
   * Releases held resources. fetch-based clients keep no connection pool, so this is a
   * no-op; it exists so callers can share lifecycle code with the Java and Python SDKs.
   */
  async close(): Promise<void> {
    return Promise.resolve();
  }
}
