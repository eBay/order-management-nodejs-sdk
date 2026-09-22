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

import type { OrderManagementConfiguration } from "../../configuration/orderManagementConfiguration.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import { TokenContext } from "../../configuration/tokenContext.js";
import { GraphQLException } from "../../exceptions/graphQLException.js";
import { OrderManagementException } from "../../exceptions/orderManagementException.js";

/**
 * Executes arbitrary GraphQL documents and returns raw JSON. Escape hatch with no
 * compile-time typing.
 */
export class DynamicGraphQLClient {
  constructor(private readonly config: OrderManagementConfiguration) {}

  async execute(
    query: string,
    variables?: Record<string, unknown>,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<unknown> {
    const token = accessToken ?? TokenContext.get() ?? this.config.accessToken;
    if (!token) {
      throw new OrderManagementException(
        "No access token. Pass accessToken or set OrderManagementConfiguration.accessToken."
      );
    }
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const defaultOptions = this.config.defaultRequestOptions ?? new RequestOptions();
    for (const [name, value] of defaultOptions.getHeaders()) {
      headers[name] = value;
    }
    if (requestOptions) {
      for (const [name, value] of requestOptions.getHeaders()) {
        headers[name] = value;
      }
    }
    const body = JSON.stringify(variables === undefined ? { query } : { query, variables });
    const graphqlUrl = this.config.graphQLBaseUrl ?? "https://api.ebay.com/graphql";
    const response = await fetch(graphqlUrl, { method: "POST", headers, body });
    if (!response.ok) {
      throw new GraphQLException([`HTTP ${response.status}: ${response.statusText}`]);
    }
    const json = (await response.json()) as {
      data?: unknown;
      errors?: { message: string }[];
    };
    if (json.errors && json.errors.length > 0) {
      throw new GraphQLException(json.errors.map((error) => error.message));
    }
    return json.data;
  }
}
