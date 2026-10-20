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

export { OrderManagementClient } from "./orderManagementClient.js";
export type { OrderManagementConfiguration } from "./configuration/index.js";
export { DEFAULT_ALLOWED_HOSTS, RequestOptions, KiotaAuthProvider } from "./configuration/index.js";
export {
  GeneratedRestClient,
  FulfillmentClient,
  LogisticsClient,
  PostOrderApiClient,
} from "./clients/rest/index.js";
export {
  DynamicGraphQLClient,
  OrderManagementGraphQLClient,
} from "./clients/graphql/index.js";
export {
  OrderManagementException,
  GraphQLException,
} from "./exceptions/index.js";
