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
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/post-order-api/client/index.js";
import {
  checkCancellationEligibility,
  getCancellation,
  createCancellationRequest,
  confirm,
  searchCancellations,
  approveCancellation,
  rejectCancellation,
  appealCaseDecision,
  getCase,
  issueCaseRefund,
  provideCaseReturnAddress,
  closeCase,
  provideCaseShipmentInfo,
  searchCases,
  createInquiry,
  sendInquiryMessage,
  escalateInquiry,
  closeInquiry,
  confirmInquiryRefund,
  getInquiry,
  issueInquiryRefund,
  provideInquiryShipmentInfo,
  searchInquiries,
  provideInquiryRefundInfo,
  createReturnRequest,
  getReturn,
  searchReturns,
  escalateReturn,
  processReturnRequest,
  markItemReceived,
  issueReturnRefund,
  getShipmentTrackingInfo,
  sendReturnMessage,
  addShippingLabelInfo,
  uploadReturnFile,
  getReturnFiles,
  getReturnPreferences,
  setReturnPreferences,
  type CheckCancellationEligibilityData,
  type GetCancellationData,
  type CreateCancellationRequestData,
  type ConfirmData,
  type SearchCancellationsData,
  type ApproveCancellationData,
  type RejectCancellationData,
  type AppealCaseDecisionData,
  type GetCaseData,
  type IssueCaseRefundData,
  type ProvideCaseReturnAddressData,
  type CloseCaseData,
  type ProvideCaseShipmentInfoData,
  type SearchCasesData,
  type CreateInquiryData,
  type SendInquiryMessageData,
  type EscalateInquiryData,
  type CloseInquiryData,
  type ConfirmInquiryRefundData,
  type GetInquiryData,
  type IssueInquiryRefundData,
  type ProvideInquiryShipmentInfoData,
  type SearchInquiriesData,
  type ProvideInquiryRefundInfoData,
  type CreateReturnRequestData,
  type GetReturnData,
  type SearchReturnsData,
  type EscalateReturnData,
  type ProcessReturnRequestData,
  type MarkItemReceivedData,
  type IssueReturnRefundData,
  type GetShipmentTrackingInfoData,
  type SendReturnMessageData,
  type AddShippingLabelInfoData,
  type UploadReturnFileData,
  type GetReturnFilesData,
  type SetReturnPreferencesData,
} from "../../generated/post-order-api/index.js";

/** Typed post-order-api REST wrapper. One method per operationId over the generated hey-api client. */
export class PostOrderApiClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OrderManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.postOrderApiBaseUrl ?? "https://api.ebay.com/post-order/v2";
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config);
  }

  async checkCancellationEligibility(
    body: CheckCancellationEligibilityData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      checkCancellationEligibility({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/octet-stream" },
      })
    );
  }

  async getCancellation(
    cancelId: NonNullable<GetCancellationData["path"]>["cancelId"],
    query?: GetCancellationData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCancellation({
        client: this.client,
        throwOnError: true,
        path: { cancelId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createCancellationRequest(
    body: CreateCancellationRequestData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createCancellationRequest({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/octet-stream" },
      })
    );
  }

  async confirm(
    cancelId: NonNullable<ConfirmData["path"]>["cancelId"],
    body: ConfirmData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      confirm({
        client: this.client,
        throwOnError: true,
        path: { cancelId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/octet-stream" },
      })
    );
  }

  async searchCancellations(
    query?: SearchCancellationsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      searchCancellations({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async approveCancellation(
    cancelId: NonNullable<ApproveCancellationData["path"]>["cancelId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      approveCancellation({
        client: this.client,
        throwOnError: true,
        path: { cancelId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async rejectCancellation(
    cancelId: NonNullable<RejectCancellationData["path"]>["cancelId"],
    body: RejectCancellationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      rejectCancellation({
        client: this.client,
        throwOnError: true,
        path: { cancelId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/octet-stream" },
      })
    );
  }

  async appealCaseDecision(
    caseId: NonNullable<AppealCaseDecisionData["path"]>["caseId"],
    body: AppealCaseDecisionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      appealCaseDecision({
        client: this.client,
        throwOnError: true,
        path: { caseId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getCase(
    caseId: NonNullable<GetCaseData["path"]>["caseId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCase({
        client: this.client,
        throwOnError: true,
        path: { caseId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async issueCaseRefund(
    caseId: NonNullable<IssueCaseRefundData["path"]>["caseId"],
    body: IssueCaseRefundData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      issueCaseRefund({
        client: this.client,
        throwOnError: true,
        path: { caseId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async provideCaseReturnAddress(
    caseId: NonNullable<ProvideCaseReturnAddressData["path"]>["caseId"],
    body: ProvideCaseReturnAddressData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      provideCaseReturnAddress({
        client: this.client,
        throwOnError: true,
        path: { caseId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async closeCase(
    caseId: NonNullable<CloseCaseData["path"]>["caseId"],
    body: CloseCaseData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      closeCase({
        client: this.client,
        throwOnError: true,
        path: { caseId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async provideCaseShipmentInfo(
    caseId: NonNullable<ProvideCaseShipmentInfoData["path"]>["caseId"],
    body: ProvideCaseShipmentInfoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      provideCaseShipmentInfo({
        client: this.client,
        throwOnError: true,
        path: { caseId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async searchCases(
    query?: SearchCasesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      searchCases({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createInquiry(
    body: CreateInquiryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createInquiry({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async sendInquiryMessage(
    inquiryId: NonNullable<SendInquiryMessageData["path"]>["inquiryId"],
    body: SendInquiryMessageData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      sendInquiryMessage({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async escalateInquiry(
    inquiryId: NonNullable<EscalateInquiryData["path"]>["inquiryId"],
    body: EscalateInquiryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      escalateInquiry({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async closeInquiry(
    inquiryId: NonNullable<CloseInquiryData["path"]>["inquiryId"],
    body: CloseInquiryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      closeInquiry({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async confirmInquiryRefund(
    inquiryId: NonNullable<ConfirmInquiryRefundData["path"]>["inquiryId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      confirmInquiryRefund({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getInquiry(
    inquiryId: NonNullable<GetInquiryData["path"]>["inquiryId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getInquiry({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async issueInquiryRefund(
    inquiryId: NonNullable<IssueInquiryRefundData["path"]>["inquiryId"],
    body: IssueInquiryRefundData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      issueInquiryRefund({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async provideInquiryShipmentInfo(
    inquiryId: NonNullable<ProvideInquiryShipmentInfoData["path"]>["inquiryId"],
    body: ProvideInquiryShipmentInfoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      provideInquiryShipmentInfo({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async searchInquiries(
    query?: SearchInquiriesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      searchInquiries({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async provideInquiryRefundInfo(
    inquiryId: NonNullable<ProvideInquiryRefundInfoData["path"]>["inquiryId"],
    body: ProvideInquiryRefundInfoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      provideInquiryRefundInfo({
        client: this.client,
        throwOnError: true,
        path: { inquiryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createReturnRequest(
    body: CreateReturnRequestData["body"],
    query?: CreateReturnRequestData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createReturnRequest({
        client: this.client,
        throwOnError: true,
        body,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getReturn(
    returnId: NonNullable<GetReturnData["path"]>["returnId"],
    query?: GetReturnData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturn({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async searchReturns(
    query?: SearchReturnsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      searchReturns({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async escalateReturn(
    returnId: NonNullable<EscalateReturnData["path"]>["returnId"],
    body: EscalateReturnData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      escalateReturn({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async processReturnRequest(
    returnId: NonNullable<ProcessReturnRequestData["path"]>["returnId"],
    body: ProcessReturnRequestData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      processReturnRequest({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async markItemReceived(
    returnId: NonNullable<MarkItemReceivedData["path"]>["returnId"],
    body: MarkItemReceivedData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      markItemReceived({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async issueReturnRefund(
    returnId: NonNullable<IssueReturnRefundData["path"]>["returnId"],
    body: IssueReturnRefundData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      issueReturnRefund({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getShipmentTrackingInfo(
    returnId: NonNullable<GetShipmentTrackingInfoData["path"]>["returnId"],
    query?: GetShipmentTrackingInfoData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShipmentTrackingInfo({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async sendReturnMessage(
    returnId: NonNullable<SendReturnMessageData["path"]>["returnId"],
    body: SendReturnMessageData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      sendReturnMessage({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async addShippingLabelInfo(
    returnId: NonNullable<AddShippingLabelInfoData["path"]>["returnId"],
    body: AddShippingLabelInfoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      addShippingLabelInfo({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async uploadReturnFile(
    returnId: NonNullable<UploadReturnFileData["path"]>["returnId"],
    body: UploadReturnFileData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      uploadReturnFile({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getReturnFiles(
    returnId: NonNullable<GetReturnFilesData["path"]>["returnId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturnFiles({
        client: this.client,
        throwOnError: true,
        path: { returnId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getReturnPreferences(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturnPreferences({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async setReturnPreferences(
    body: SetReturnPreferencesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      setReturnPreferences({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/octet-stream" },
      })
    );
  }
}
