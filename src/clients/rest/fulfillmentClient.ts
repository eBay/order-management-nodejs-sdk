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
} from "../../generated/fulfillment/client/index.js";
import {
  getOrder,
  getOrders,
  issueRefund,
  getShippingFulfillments,
  createShippingFulfillment,
  getShippingFulfillment,
  getPaymentDispute,
  fetchEvidenceContent,
  getActivities,
  getPaymentDisputeSummaries,
  contestPaymentDispute,
  acceptPaymentDispute,
  uploadEvidenceFile,
  addEvidence,
  updateEvidence,
  createAdditionalShippingFulfillment,
  type GetOrderData,
  type GetOrdersData,
  type IssueRefundData,
  type GetShippingFulfillmentsData,
  type CreateShippingFulfillmentData,
  type GetShippingFulfillmentData,
  type GetPaymentDisputeData,
  type FetchEvidenceContentData,
  type GetActivitiesData,
  type GetPaymentDisputeSummariesData,
  type ContestPaymentDisputeData,
  type AcceptPaymentDisputeData,
  type UploadEvidenceFileData,
  type AddEvidenceData,
  type UpdateEvidenceData,
  type CreateAdditionalShippingFulfillmentData,
} from "../../generated/fulfillment/index.js";

/** Typed fulfillment REST wrapper. One method per operationId over the generated hey-api client. */
export class FulfillmentClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OrderManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.fulfillmentBaseUrl ?? "https://apiz.ebay.com/sell/fulfillment/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getOrder(
    orderId: NonNullable<GetOrderData["path"]>["orderId"],
    query?: GetOrderData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOrder({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getOrders(
    query?: GetOrdersData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOrders({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async issueRefund(
    orderId: NonNullable<IssueRefundData["path"]>["order_id"],
    body: IssueRefundData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      issueRefund({
        client: this.client,
        throwOnError: true,
        path: { order_id: orderId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getShippingFulfillments(
    orderId: NonNullable<GetShippingFulfillmentsData["path"]>["orderId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingFulfillments({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createShippingFulfillment(
    orderId: NonNullable<CreateShippingFulfillmentData["path"]>["orderId"],
    body: CreateShippingFulfillmentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createShippingFulfillment({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getShippingFulfillment(
    orderId: NonNullable<GetShippingFulfillmentData["path"]>["orderId"],
    fulfillmentId: NonNullable<GetShippingFulfillmentData["path"]>["fulfillmentId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingFulfillment({
        client: this.client,
        throwOnError: true,
        path: { orderId, fulfillmentId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPaymentDispute(
    paymentDisputeId: NonNullable<GetPaymentDisputeData["path"]>["payment_dispute_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentDispute({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async fetchEvidenceContent(
    paymentDisputeId: NonNullable<FetchEvidenceContentData["path"]>["payment_dispute_id"],
    query: FetchEvidenceContentData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      fetchEvidenceContent({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getActivities(
    paymentDisputeId: NonNullable<GetActivitiesData["path"]>["payment_dispute_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getActivities({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPaymentDisputeSummaries(
    query?: GetPaymentDisputeSummariesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentDisputeSummaries({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async contestPaymentDispute(
    paymentDisputeId: NonNullable<ContestPaymentDisputeData["path"]>["payment_dispute_id"],
    body: ContestPaymentDisputeData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      contestPaymentDispute({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async acceptPaymentDispute(
    paymentDisputeId: NonNullable<AcceptPaymentDisputeData["path"]>["payment_dispute_id"],
    body: AcceptPaymentDisputeData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      acceptPaymentDispute({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async uploadEvidenceFile(
    paymentDisputeId: NonNullable<UploadEvidenceFileData["path"]>["payment_dispute_id"],
    body: UploadEvidenceFileData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      uploadEvidenceFile({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async addEvidence(
    paymentDisputeId: NonNullable<AddEvidenceData["path"]>["payment_dispute_id"],
    body: AddEvidenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      addEvidence({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateEvidence(
    paymentDisputeId: NonNullable<UpdateEvidenceData["path"]>["payment_dispute_id"],
    body: UpdateEvidenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateEvidence({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createAdditionalShippingFulfillment(
    orderId: NonNullable<CreateAdditionalShippingFulfillmentData["path"]>["orderId"],
    body: CreateAdditionalShippingFulfillmentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createAdditionalShippingFulfillment({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
