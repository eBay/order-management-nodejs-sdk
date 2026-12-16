# ChangeLog

## 0.5.0 (12/16/2026)

### Breaking changes

- GraphQL types no longer use `unknown` for custom scalars. `Decimal` fields, such as `Amount.value`, `AmountInput.value` and `ExchangeAmount.exchangeRate`, are now `string`, and so is `AddressInput.country` (`CountryCode`). Code that passed a number where the API expects a `Decimal` no longer type-checks: pass a string such as `"25.00"`.

## 0.4.1 (12/14/2026)

### Fixed

- REST errors keep their HTTP status. `OrderManagementException.statusCode` is now set for every HTTP error response, and the message reads `HTTP <status>: <eBay error message>` instead of `Unknown error`.
- `fulfillment.uploadEvidenceFile` sends `multipart/form-data` with its boundary instead of `application/json`.

### Added

- `OrderManagementException.responseBody` holds the decoded error response body, including eBay's `errors` array.

### Changed

- Regenerated from the latest SDK definitions.

## 0.4.0 (11/26/2026)

### Breaking changes

- eBay lists the Post-Order API as legacy, so it is removed. For returns, cancellations and inquiries, use the GraphQL operations.
- The return rule listing group and in-store return operations are no longer in eBay's GraphQL schema, so they are removed.

- The following clients were removed:
  - `PostOrderApiClient`
- The following operations were removed from `OrderManagementGraphQLClient`:
  - `addListingsToReturnRuleListingGroup`
  - `createInStoreReturn`
  - `createReturnRuleListingGroup`
  - `deleteReturnRuleListingGroup`
  - `returnRuleListingGroup`
- The following members were removed from `OrderManagementClient`:
  - `postOrderApi`
- The following operations changed signature on `FulfillmentClient`:
| Operation | Previous signature | New signature |
| --- | --- | --- |
| `getShippingFulfillment` | `getShippingFulfillment(NonNullable<GetShippingFulfillmentData["path"]>["fulfillmentId"] fulfillmentId, NonNullable<GetShippingFulfillmentData["path"]>["orderId"] orderId, string accessToken, RequestOptions requestOptions)` | `getShippingFulfillment(NonNullable<GetShippingFulfillmentData["path"]>["orderId"] orderId, NonNullable<GetShippingFulfillmentData["path"]>["fulfillmentId"] fulfillmentId, string accessToken, RequestOptions requestOptions)` |

### Security

- REST and GraphQL clients check their URL before attaching the access token, also when you construct them directly instead of through `OrderManagementClient`. REST clients re-check the current `allowedHosts` on every request.

### Added

- The following operations were added to `FulfillmentClient`:
  - `createAdditionalShippingFulfillment`

- Local mock servers: a base URL may use plain `http` when its host is a loopback host (`127.0.0.1`, `::1` or `localhost`) that you also pass in `allowedHosts`, for example `allowedHosts: ["127.0.0.1"]`. Every other host still requires `https`. The new frozen `LOOPBACK_HOSTS` export lists the loopback hosts.

### Changed

- Updated the `fulfillment` OpenAPI document to the latest definitions.
- Updated the GraphQL schema to the latest definitions.
- Hosts are compared lowercased and without IPv6 brackets, so `[::1]` and `::1` match.
- Rejected URLs now throw `URL must use https, or http on a loopback host: <url>` or `Host <host> is not trusted; add it to allowedHosts to send the access token there: <url>`, instead of `Invalid host: ...`.
- `GeneratedRestClient` takes an optional fourth `baseUrl` argument. When set, each request re-checks it.

## 0.3.0 (11/10/2026)

- **Security:** upgraded the generated REST clients to `@hey-api/openapi-ts` 0.99.0, which fixes [GHSA-hhx9-57xq-r5rw](https://osv.dev/vulnerability/GHSA-hhx9-57xq-r5rw) (CVE-2026-48819, prototype pollution in `buildClientParams`). The SDK no longer depends on the deprecated `@hey-api/client-fetch` package, which carried the affected code and has no fixed release. Each API now ships its own generated fetch client. The SDK never called the affected function, but dependency scanners flagged the package.
- **Breaking:** `DEFAULT_ALLOWED_HOSTS` now lists only the hosts this SDK's APIs use, plus their sandbox counterparts. Removed: `apim.ebay.com`, `apim.sandbox.ebay.com`. If you point a base URL at one of these hosts, add it to the `allowedHosts` configuration option. Otherwise the client constructor throws `Invalid host`.
- **Breaking:** `GeneratedRestClient` is now generic, and its constructor takes the generated hey-api client instead of a base URL. This only affects code that subclasses it.

## 0.2.0 (09/22/2026)

- The following clients were added:
  - `FulfillmentClient`
  - `LogisticsClient`
  - `PostOrderApiClient`
- The following operations were added to `OrderManagementGraphQLClient`:
  - `addListingsToReturnRuleListingGroup`
  - `appendSellerReturnResponseRule`
  - `appendSellerReturnToAddressRule`
  - `approveContractCancellation`
  - `approveReturn`
  - `attachReturnShipmentLabel`
  - `bulkUpdateItemCommitmentTags`
  - `bulkUpdateOrderTags`
  - `bulkUpdatePurchaseQuotes`
  - `commitToPurchase`
  - `contractCancellation`
  - `createInStoreReturn`
  - `createItemCommitmentCancellation`
  - `createOrderCancellation`
  - `createPurchaseQuote`
  - `createPurchaseQuoteCancellation`
  - `createReturnRuleListingGroup`
  - `declineContractCancellation`
  - `declineReturn`
  - `deleteReturnRuleListingGroup`
  - `deleteSellerReturnRule`
  - `itemCommitments`
  - `itemCommitmentsByIds`
  - `markItemCommitmentsPaid`
  - `markOrdersPaid`
  - `orderInquiry`
  - `orderLineItemsByIds`
  - `orderReturn`
  - `orders`
  - `ordersByIds`
  - `processOrderInquiryRefund`
  - `processReturnRefund`
  - `proposeKeepItemWithPartialRefund`
  - `provideRmaNumber`
  - `provideShipmentInfoForItemNotReceivedInquiry`
  - `purchaseQuoteLineItemsByIds`
  - `purchaseQuotes`
  - `purchaseQuotesByIds`
  - `recordReturnLabelSentOffline`
  - `recordReturnReceived`
  - `requestPurchaseQuote`
  - `returnRuleListingGroup`
  - `sellerContractCancellations`
  - `sellerOrderInquiries`
  - `sellerOrderReturns`
  - `sellerReturnPreference`
  - `sendOrderInquiryMessage`
  - `sendReturnMessage`
  - `submitOrderInquiryReferral`
  - `submitReturnReferral`
  - `updateSellerReturnResponseRuleCondition`
  - `updateSellerReturnResponseRulesPriorities`
  - `updateSellerReturnRuleStatus`
  - `updateSellerReturnToAddressRuleCondition`
  - `updateSellerReturnToAddressRulesPriorities`
  - `updateSellerRmaPreference`
- The following members were added to `OrderManagementClient`:
  - `fulfillment`
  - `graphql`
  - `logistics`
  - `OrderManagementClient(OrderManagementConfiguration | undefined)`
  - `postOrderApi`
