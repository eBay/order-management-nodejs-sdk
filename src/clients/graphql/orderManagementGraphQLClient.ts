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

import { GraphQLClient, ClientError } from "graphql-request";
import { RequestOptions } from "../../configuration/requestOptions.js";
import type { OrderManagementConfiguration } from "../../configuration/orderManagementConfiguration.js";
import { GraphQLException } from "../../exceptions/graphQLException.js";
import { OrderManagementException } from "../../exceptions/orderManagementException.js";
import { DynamicGraphQLClient } from "./dynamicGraphQLClient.js";
import {
  getSdk,
  type SdkFunctionWrapper,
  type AddListingsToReturnRuleListingGroupMutation,
  type AddListingsToReturnRuleListingGroupMutationVariables,
  type AppendSellerReturnResponseRuleMutation,
  type AppendSellerReturnResponseRuleMutationVariables,
  type AppendSellerReturnToAddressRuleMutation,
  type AppendSellerReturnToAddressRuleMutationVariables,
  type ApproveContractCancellationMutation,
  type ApproveContractCancellationMutationVariables,
  type ApproveReturnMutation,
  type ApproveReturnMutationVariables,
  type AttachReturnShipmentLabelMutation,
  type AttachReturnShipmentLabelMutationVariables,
  type BulkUpdateItemCommitmentTagsMutation,
  type BulkUpdateItemCommitmentTagsMutationVariables,
  type BulkUpdateOrderTagsMutation,
  type BulkUpdateOrderTagsMutationVariables,
  type BulkUpdatePurchaseQuotesMutation,
  type BulkUpdatePurchaseQuotesMutationVariables,
  type CommitToPurchaseMutation,
  type CommitToPurchaseMutationVariables,
  type ContractCancellationQuery,
  type ContractCancellationQueryVariables,
  type CreateInStoreReturnMutation,
  type CreateInStoreReturnMutationVariables,
  type CreateItemCommitmentCancellationMutation,
  type CreateItemCommitmentCancellationMutationVariables,
  type CreateOrderCancellationMutation,
  type CreateOrderCancellationMutationVariables,
  type CreatePurchaseQuoteMutation,
  type CreatePurchaseQuoteMutationVariables,
  type CreatePurchaseQuoteCancellationMutation,
  type CreatePurchaseQuoteCancellationMutationVariables,
  type CreateReturnRuleListingGroupMutation,
  type CreateReturnRuleListingGroupMutationVariables,
  type DeclineContractCancellationMutation,
  type DeclineContractCancellationMutationVariables,
  type DeclineReturnMutation,
  type DeclineReturnMutationVariables,
  type DeleteReturnRuleListingGroupMutation,
  type DeleteReturnRuleListingGroupMutationVariables,
  type DeleteSellerReturnRuleMutation,
  type DeleteSellerReturnRuleMutationVariables,
  type ItemCommitmentsQuery,
  type ItemCommitmentsQueryVariables,
  type ItemCommitmentsByIdsQuery,
  type ItemCommitmentsByIdsQueryVariables,
  type MarkItemCommitmentsPaidMutation,
  type MarkItemCommitmentsPaidMutationVariables,
  type MarkOrdersPaidMutation,
  type MarkOrdersPaidMutationVariables,
  type OrderInquiryQuery,
  type OrderInquiryQueryVariables,
  type OrderLineItemsByIdsQuery,
  type OrderLineItemsByIdsQueryVariables,
  type OrderReturnQuery,
  type OrderReturnQueryVariables,
  type OrdersQuery,
  type OrdersQueryVariables,
  type OrdersByIdsQuery,
  type OrdersByIdsQueryVariables,
  type ProcessOrderInquiryRefundMutation,
  type ProcessOrderInquiryRefundMutationVariables,
  type ProcessReturnRefundMutation,
  type ProcessReturnRefundMutationVariables,
  type ProposeKeepItemWithPartialRefundMutation,
  type ProposeKeepItemWithPartialRefundMutationVariables,
  type ProvideRmaNumberMutation,
  type ProvideRmaNumberMutationVariables,
  type ProvideShipmentInfoForItemNotReceivedInquiryMutation,
  type ProvideShipmentInfoForItemNotReceivedInquiryMutationVariables,
  type PurchaseQuoteLineItemsByIdsQuery,
  type PurchaseQuoteLineItemsByIdsQueryVariables,
  type PurchaseQuotesQuery,
  type PurchaseQuotesQueryVariables,
  type PurchaseQuotesByIdsQuery,
  type PurchaseQuotesByIdsQueryVariables,
  type RecordReturnLabelSentOfflineMutation,
  type RecordReturnLabelSentOfflineMutationVariables,
  type RecordReturnReceivedMutation,
  type RecordReturnReceivedMutationVariables,
  type RequestPurchaseQuoteMutation,
  type RequestPurchaseQuoteMutationVariables,
  type ReturnRuleListingGroupQuery,
  type ReturnRuleListingGroupQueryVariables,
  type SellerContractCancellationsQuery,
  type SellerContractCancellationsQueryVariables,
  type SellerOrderInquiriesQuery,
  type SellerOrderInquiriesQueryVariables,
  type SellerOrderReturnsQuery,
  type SellerOrderReturnsQueryVariables,
  type SellerReturnPreferenceQuery,
  type SellerReturnPreferenceQueryVariables,
  type SendOrderInquiryMessageMutation,
  type SendOrderInquiryMessageMutationVariables,
  type SendReturnMessageMutation,
  type SendReturnMessageMutationVariables,
  type SubmitOrderInquiryReferralMutation,
  type SubmitOrderInquiryReferralMutationVariables,
  type SubmitReturnReferralMutation,
  type SubmitReturnReferralMutationVariables,
  type UpdateSellerReturnResponseRuleConditionMutation,
  type UpdateSellerReturnResponseRuleConditionMutationVariables,
  type UpdateSellerReturnResponseRulesPrioritiesMutation,
  type UpdateSellerReturnResponseRulesPrioritiesMutationVariables,
  type UpdateSellerReturnRuleStatusMutation,
  type UpdateSellerReturnRuleStatusMutationVariables,
  type UpdateSellerReturnToAddressRuleConditionMutation,
  type UpdateSellerReturnToAddressRuleConditionMutationVariables,
  type UpdateSellerReturnToAddressRulesPrioritiesMutation,
  type UpdateSellerReturnToAddressRulesPrioritiesMutationVariables,
  type UpdateSellerRmaPreferenceMutation,
  type UpdateSellerRmaPreferenceMutationVariables,
} from "../../generated/graphql/sdk.js";

type Sdk = ReturnType<typeof getSdk>;

/**
 * Strongly-typed GraphQL client over the SDK generated by GraphQL Code Generator from the
 * eBay schema and the operation documents in src/graphql/operations.
 */
export class OrderManagementGraphQLClient {
  private readonly sdk: Sdk;

  constructor(
    private readonly dynamic: DynamicGraphQLClient,
    private readonly config: OrderManagementConfiguration
  ) {
    const client = new GraphQLClient(
      this.config.graphQLBaseUrl ?? "https://api.ebay.com/graphql"
    );
    const wrapper: SdkFunctionWrapper = async (action) => {
      try {
        return await action();
      } catch (error) {
        if (error instanceof ClientError) {
          throw new GraphQLException(
            error.response?.errors?.map((item) => item.message) ?? [error.message]
          );
        }
        throw error;
      }
    };
    this.sdk = getSdk(client, wrapper);
  }

  private run<T>(
    call: (headers: Record<string, string>) => Promise<T>,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<T> {
    const token = accessToken !== undefined ? accessToken : this.config.accessToken;
    if (!token) {
      throw new OrderManagementException(
        "No access token. Pass accessToken or set OrderManagementConfiguration.accessToken."
      );
    }
    const headers: Record<string, string> = {};
    const defaultOptions = this.config.defaultRequestOptions ?? new RequestOptions();
    for (const [name, value] of defaultOptions.getHeaders()) {
      headers[name] = value;
    }
    if (requestOptions) {
      for (const [name, value] of requestOptions.getHeaders()) {
        headers[name] = value;
      }
    }
    headers["Authorization"] = `Bearer ${token}`;
    return call(headers);
  }

  addListingsToReturnRuleListingGroup(
    variables: AddListingsToReturnRuleListingGroupMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<AddListingsToReturnRuleListingGroupMutation> {
    return this.run(
      (headers) => this.sdk.AddListingsToReturnRuleListingGroup(variables, headers),
      accessToken,
      requestOptions
    );
  }

  appendSellerReturnResponseRule(
    variables: AppendSellerReturnResponseRuleMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<AppendSellerReturnResponseRuleMutation> {
    return this.run(
      (headers) => this.sdk.AppendSellerReturnResponseRule(variables, headers),
      accessToken,
      requestOptions
    );
  }

  appendSellerReturnToAddressRule(
    variables: AppendSellerReturnToAddressRuleMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<AppendSellerReturnToAddressRuleMutation> {
    return this.run(
      (headers) => this.sdk.AppendSellerReturnToAddressRule(variables, headers),
      accessToken,
      requestOptions
    );
  }

  approveContractCancellation(
    variables: ApproveContractCancellationMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ApproveContractCancellationMutation> {
    return this.run(
      (headers) => this.sdk.ApproveContractCancellation(variables, headers),
      accessToken,
      requestOptions
    );
  }

  approveReturn(
    variables: ApproveReturnMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ApproveReturnMutation> {
    return this.run(
      (headers) => this.sdk.ApproveReturn(variables, headers),
      accessToken,
      requestOptions
    );
  }

  attachReturnShipmentLabel(
    variables: AttachReturnShipmentLabelMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<AttachReturnShipmentLabelMutation> {
    return this.run(
      (headers) => this.sdk.AttachReturnShipmentLabel(variables, headers),
      accessToken,
      requestOptions
    );
  }

  bulkUpdateItemCommitmentTags(
    variables: BulkUpdateItemCommitmentTagsMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<BulkUpdateItemCommitmentTagsMutation> {
    return this.run(
      (headers) => this.sdk.BulkUpdateItemCommitmentTags(variables, headers),
      accessToken,
      requestOptions
    );
  }

  bulkUpdateOrderTags(
    variables: BulkUpdateOrderTagsMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<BulkUpdateOrderTagsMutation> {
    return this.run(
      (headers) => this.sdk.BulkUpdateOrderTags(variables, headers),
      accessToken,
      requestOptions
    );
  }

  bulkUpdatePurchaseQuotes(
    variables: BulkUpdatePurchaseQuotesMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<BulkUpdatePurchaseQuotesMutation> {
    return this.run(
      (headers) => this.sdk.BulkUpdatePurchaseQuotes(variables, headers),
      accessToken,
      requestOptions
    );
  }

  commitToPurchase(
    variables: CommitToPurchaseMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CommitToPurchaseMutation> {
    return this.run(
      (headers) => this.sdk.CommitToPurchase(variables, headers),
      accessToken,
      requestOptions
    );
  }

  contractCancellation(
    variables: ContractCancellationQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ContractCancellationQuery> {
    return this.run(
      (headers) => this.sdk.ContractCancellation(variables, headers),
      accessToken,
      requestOptions
    );
  }

  createInStoreReturn(
    variables: CreateInStoreReturnMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CreateInStoreReturnMutation> {
    return this.run(
      (headers) => this.sdk.CreateInStoreReturn(variables, headers),
      accessToken,
      requestOptions
    );
  }

  createItemCommitmentCancellation(
    variables: CreateItemCommitmentCancellationMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CreateItemCommitmentCancellationMutation> {
    return this.run(
      (headers) => this.sdk.CreateItemCommitmentCancellation(variables, headers),
      accessToken,
      requestOptions
    );
  }

  createOrderCancellation(
    variables: CreateOrderCancellationMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CreateOrderCancellationMutation> {
    return this.run(
      (headers) => this.sdk.CreateOrderCancellation(variables, headers),
      accessToken,
      requestOptions
    );
  }

  createPurchaseQuote(
    variables: CreatePurchaseQuoteMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CreatePurchaseQuoteMutation> {
    return this.run(
      (headers) => this.sdk.CreatePurchaseQuote(variables, headers),
      accessToken,
      requestOptions
    );
  }

  createPurchaseQuoteCancellation(
    variables: CreatePurchaseQuoteCancellationMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CreatePurchaseQuoteCancellationMutation> {
    return this.run(
      (headers) => this.sdk.CreatePurchaseQuoteCancellation(variables, headers),
      accessToken,
      requestOptions
    );
  }

  createReturnRuleListingGroup(
    variables: CreateReturnRuleListingGroupMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<CreateReturnRuleListingGroupMutation> {
    return this.run(
      (headers) => this.sdk.CreateReturnRuleListingGroup(variables, headers),
      accessToken,
      requestOptions
    );
  }

  declineContractCancellation(
    variables: DeclineContractCancellationMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<DeclineContractCancellationMutation> {
    return this.run(
      (headers) => this.sdk.DeclineContractCancellation(variables, headers),
      accessToken,
      requestOptions
    );
  }

  declineReturn(
    variables: DeclineReturnMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<DeclineReturnMutation> {
    return this.run(
      (headers) => this.sdk.DeclineReturn(variables, headers),
      accessToken,
      requestOptions
    );
  }

  deleteReturnRuleListingGroup(
    variables: DeleteReturnRuleListingGroupMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<DeleteReturnRuleListingGroupMutation> {
    return this.run(
      (headers) => this.sdk.DeleteReturnRuleListingGroup(variables, headers),
      accessToken,
      requestOptions
    );
  }

  deleteSellerReturnRule(
    variables: DeleteSellerReturnRuleMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<DeleteSellerReturnRuleMutation> {
    return this.run(
      (headers) => this.sdk.DeleteSellerReturnRule(variables, headers),
      accessToken,
      requestOptions
    );
  }

  itemCommitments(
    variables: ItemCommitmentsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ItemCommitmentsQuery> {
    return this.run(
      (headers) => this.sdk.ItemCommitments(variables, headers),
      accessToken,
      requestOptions
    );
  }

  itemCommitmentsByIds(
    variables: ItemCommitmentsByIdsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ItemCommitmentsByIdsQuery> {
    return this.run(
      (headers) => this.sdk.ItemCommitmentsByIds(variables, headers),
      accessToken,
      requestOptions
    );
  }

  markItemCommitmentsPaid(
    variables: MarkItemCommitmentsPaidMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<MarkItemCommitmentsPaidMutation> {
    return this.run(
      (headers) => this.sdk.MarkItemCommitmentsPaid(variables, headers),
      accessToken,
      requestOptions
    );
  }

  markOrdersPaid(
    variables: MarkOrdersPaidMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<MarkOrdersPaidMutation> {
    return this.run(
      (headers) => this.sdk.MarkOrdersPaid(variables, headers),
      accessToken,
      requestOptions
    );
  }

  orderInquiry(
    variables: OrderInquiryQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<OrderInquiryQuery> {
    return this.run(
      (headers) => this.sdk.OrderInquiry(variables, headers),
      accessToken,
      requestOptions
    );
  }

  orderLineItemsByIds(
    variables: OrderLineItemsByIdsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<OrderLineItemsByIdsQuery> {
    return this.run(
      (headers) => this.sdk.OrderLineItemsByIds(variables, headers),
      accessToken,
      requestOptions
    );
  }

  orderReturn(
    variables: OrderReturnQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<OrderReturnQuery> {
    return this.run(
      (headers) => this.sdk.OrderReturn(variables, headers),
      accessToken,
      requestOptions
    );
  }

  orders(
    variables: OrdersQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<OrdersQuery> {
    return this.run(
      (headers) => this.sdk.Orders(variables, headers),
      accessToken,
      requestOptions
    );
  }

  ordersByIds(
    variables: OrdersByIdsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<OrdersByIdsQuery> {
    return this.run(
      (headers) => this.sdk.OrdersByIds(variables, headers),
      accessToken,
      requestOptions
    );
  }

  processOrderInquiryRefund(
    variables: ProcessOrderInquiryRefundMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ProcessOrderInquiryRefundMutation> {
    return this.run(
      (headers) => this.sdk.ProcessOrderInquiryRefund(variables, headers),
      accessToken,
      requestOptions
    );
  }

  processReturnRefund(
    variables: ProcessReturnRefundMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ProcessReturnRefundMutation> {
    return this.run(
      (headers) => this.sdk.ProcessReturnRefund(variables, headers),
      accessToken,
      requestOptions
    );
  }

  proposeKeepItemWithPartialRefund(
    variables: ProposeKeepItemWithPartialRefundMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ProposeKeepItemWithPartialRefundMutation> {
    return this.run(
      (headers) => this.sdk.ProposeKeepItemWithPartialRefund(variables, headers),
      accessToken,
      requestOptions
    );
  }

  provideRmaNumber(
    variables: ProvideRmaNumberMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ProvideRmaNumberMutation> {
    return this.run(
      (headers) => this.sdk.ProvideRmaNumber(variables, headers),
      accessToken,
      requestOptions
    );
  }

  provideShipmentInfoForItemNotReceivedInquiry(
    variables: ProvideShipmentInfoForItemNotReceivedInquiryMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ProvideShipmentInfoForItemNotReceivedInquiryMutation> {
    return this.run(
      (headers) => this.sdk.ProvideShipmentInfoForItemNotReceivedInquiry(variables, headers),
      accessToken,
      requestOptions
    );
  }

  purchaseQuoteLineItemsByIds(
    variables: PurchaseQuoteLineItemsByIdsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<PurchaseQuoteLineItemsByIdsQuery> {
    return this.run(
      (headers) => this.sdk.PurchaseQuoteLineItemsByIds(variables, headers),
      accessToken,
      requestOptions
    );
  }

  purchaseQuotes(
    variables: PurchaseQuotesQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<PurchaseQuotesQuery> {
    return this.run(
      (headers) => this.sdk.PurchaseQuotes(variables, headers),
      accessToken,
      requestOptions
    );
  }

  purchaseQuotesByIds(
    variables: PurchaseQuotesByIdsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<PurchaseQuotesByIdsQuery> {
    return this.run(
      (headers) => this.sdk.PurchaseQuotesByIds(variables, headers),
      accessToken,
      requestOptions
    );
  }

  recordReturnLabelSentOffline(
    variables: RecordReturnLabelSentOfflineMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<RecordReturnLabelSentOfflineMutation> {
    return this.run(
      (headers) => this.sdk.RecordReturnLabelSentOffline(variables, headers),
      accessToken,
      requestOptions
    );
  }

  recordReturnReceived(
    variables: RecordReturnReceivedMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<RecordReturnReceivedMutation> {
    return this.run(
      (headers) => this.sdk.RecordReturnReceived(variables, headers),
      accessToken,
      requestOptions
    );
  }

  requestPurchaseQuote(
    variables: RequestPurchaseQuoteMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<RequestPurchaseQuoteMutation> {
    return this.run(
      (headers) => this.sdk.RequestPurchaseQuote(variables, headers),
      accessToken,
      requestOptions
    );
  }

  returnRuleListingGroup(
    variables: ReturnRuleListingGroupQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<ReturnRuleListingGroupQuery> {
    return this.run(
      (headers) => this.sdk.ReturnRuleListingGroup(variables, headers),
      accessToken,
      requestOptions
    );
  }

  sellerContractCancellations(
    variables: SellerContractCancellationsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SellerContractCancellationsQuery> {
    return this.run(
      (headers) => this.sdk.SellerContractCancellations(variables, headers),
      accessToken,
      requestOptions
    );
  }

  sellerOrderInquiries(
    variables: SellerOrderInquiriesQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SellerOrderInquiriesQuery> {
    return this.run(
      (headers) => this.sdk.SellerOrderInquiries(variables, headers),
      accessToken,
      requestOptions
    );
  }

  sellerOrderReturns(
    variables: SellerOrderReturnsQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SellerOrderReturnsQuery> {
    return this.run(
      (headers) => this.sdk.SellerOrderReturns(variables, headers),
      accessToken,
      requestOptions
    );
  }

  sellerReturnPreference(
    variables: SellerReturnPreferenceQueryVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SellerReturnPreferenceQuery> {
    return this.run(
      (headers) => this.sdk.SellerReturnPreference(variables, headers),
      accessToken,
      requestOptions
    );
  }

  sendOrderInquiryMessage(
    variables: SendOrderInquiryMessageMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SendOrderInquiryMessageMutation> {
    return this.run(
      (headers) => this.sdk.SendOrderInquiryMessage(variables, headers),
      accessToken,
      requestOptions
    );
  }

  sendReturnMessage(
    variables: SendReturnMessageMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SendReturnMessageMutation> {
    return this.run(
      (headers) => this.sdk.SendReturnMessage(variables, headers),
      accessToken,
      requestOptions
    );
  }

  submitOrderInquiryReferral(
    variables: SubmitOrderInquiryReferralMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SubmitOrderInquiryReferralMutation> {
    return this.run(
      (headers) => this.sdk.SubmitOrderInquiryReferral(variables, headers),
      accessToken,
      requestOptions
    );
  }

  submitReturnReferral(
    variables: SubmitReturnReferralMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<SubmitReturnReferralMutation> {
    return this.run(
      (headers) => this.sdk.SubmitReturnReferral(variables, headers),
      accessToken,
      requestOptions
    );
  }

  updateSellerReturnResponseRuleCondition(
    variables: UpdateSellerReturnResponseRuleConditionMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<UpdateSellerReturnResponseRuleConditionMutation> {
    return this.run(
      (headers) => this.sdk.UpdateSellerReturnResponseRuleCondition(variables, headers),
      accessToken,
      requestOptions
    );
  }

  updateSellerReturnResponseRulesPriorities(
    variables: UpdateSellerReturnResponseRulesPrioritiesMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<UpdateSellerReturnResponseRulesPrioritiesMutation> {
    return this.run(
      (headers) => this.sdk.UpdateSellerReturnResponseRulesPriorities(variables, headers),
      accessToken,
      requestOptions
    );
  }

  updateSellerReturnRuleStatus(
    variables: UpdateSellerReturnRuleStatusMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<UpdateSellerReturnRuleStatusMutation> {
    return this.run(
      (headers) => this.sdk.UpdateSellerReturnRuleStatus(variables, headers),
      accessToken,
      requestOptions
    );
  }

  updateSellerReturnToAddressRuleCondition(
    variables: UpdateSellerReturnToAddressRuleConditionMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<UpdateSellerReturnToAddressRuleConditionMutation> {
    return this.run(
      (headers) => this.sdk.UpdateSellerReturnToAddressRuleCondition(variables, headers),
      accessToken,
      requestOptions
    );
  }

  updateSellerReturnToAddressRulesPriorities(
    variables: UpdateSellerReturnToAddressRulesPrioritiesMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<UpdateSellerReturnToAddressRulesPrioritiesMutation> {
    return this.run(
      (headers) => this.sdk.UpdateSellerReturnToAddressRulesPriorities(variables, headers),
      accessToken,
      requestOptions
    );
  }

  updateSellerRmaPreference(
    variables: UpdateSellerRmaPreferenceMutationVariables,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<UpdateSellerRmaPreferenceMutation> {
    return this.run(
      (headers) => this.sdk.UpdateSellerRmaPreference(variables, headers),
      accessToken,
      requestOptions
    );
  }

  /**
   * Execute an arbitrary GraphQL query or mutation (escape hatch).
   *
   * WARNING — GraphQL injection risk. Never interpolate user-supplied input
   * directly into the query string. Always pass dynamic values via `variables`
   * so the server handles escaping. This method is intentionally unsafe and
   * untyped; prefer the generated operations when they cover the query.
   */
  executeRawUnsafe(
    query: string,
    variables?: Record<string, unknown>,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<unknown> {
    return this.dynamic.execute(query, variables, accessToken, requestOptions);
  }
}
