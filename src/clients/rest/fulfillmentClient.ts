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
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { OrderManagementConfiguration } from "../../configuration/orderManagementConfiguration.js";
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
} from "../../generated/fulfillment/index.js";

/** Typed fulfillment REST wrapper. One method per operationId over the generated hey-api client. */
export class FulfillmentClient extends GeneratedRestClient {
  constructor(config: OrderManagementConfiguration, auth: KiotaAuthProvider) {
    super(config.fulfillmentBaseUrl ?? "https://apiz.ebay.com/sell/fulfillment/v1", auth, config);
  }

  async getOrder(
    orderId: NonNullable<GetOrderData["path"]>["orderId"],
    query?: GetOrderData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getOrder({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getOrders(
    query?: GetOrdersData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getOrders({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async issueRefund(
    orderId: NonNullable<IssueRefundData["path"]>["order_id"],
    body: IssueRefundData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      issueRefund({
        client: this.client,
        throwOnError: true,
        path: { order_id: orderId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getShippingFulfillments(
    orderId: NonNullable<GetShippingFulfillmentsData["path"]>["orderId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getShippingFulfillments({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async createShippingFulfillment(
    orderId: NonNullable<CreateShippingFulfillmentData["path"]>["orderId"],
    body: CreateShippingFulfillmentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createShippingFulfillment({
        client: this.client,
        throwOnError: true,
        path: { orderId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getShippingFulfillment(
    fulfillmentId: NonNullable<GetShippingFulfillmentData["path"]>["fulfillmentId"],
    orderId: NonNullable<GetShippingFulfillmentData["path"]>["orderId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getShippingFulfillment({
        client: this.client,
        throwOnError: true,
        path: { fulfillmentId, orderId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getPaymentDispute(
    paymentDisputeId: NonNullable<GetPaymentDisputeData["path"]>["payment_dispute_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getPaymentDispute({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async fetchEvidenceContent(
    paymentDisputeId: NonNullable<FetchEvidenceContentData["path"]>["payment_dispute_id"],
    query: FetchEvidenceContentData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      fetchEvidenceContent({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getActivities(
    paymentDisputeId: NonNullable<GetActivitiesData["path"]>["payment_dispute_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getActivities({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getPaymentDisputeSummaries(
    query?: GetPaymentDisputeSummariesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getPaymentDisputeSummaries({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async contestPaymentDispute(
    paymentDisputeId: NonNullable<ContestPaymentDisputeData["path"]>["payment_dispute_id"],
    body: ContestPaymentDisputeData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      contestPaymentDispute({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async acceptPaymentDispute(
    paymentDisputeId: NonNullable<AcceptPaymentDisputeData["path"]>["payment_dispute_id"],
    body: AcceptPaymentDisputeData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      acceptPaymentDispute({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async uploadEvidenceFile(
    paymentDisputeId: NonNullable<UploadEvidenceFileData["path"]>["payment_dispute_id"],
    body: UploadEvidenceFileData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      uploadEvidenceFile({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async addEvidence(
    paymentDisputeId: NonNullable<AddEvidenceData["path"]>["payment_dispute_id"],
    body: AddEvidenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      addEvidence({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateEvidence(
    paymentDisputeId: NonNullable<UpdateEvidenceData["path"]>["payment_dispute_id"],
    body: UpdateEvidenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      updateEvidence({
        client: this.client,
        throwOnError: true,
        path: { payment_dispute_id: paymentDisputeId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
