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

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import { gql } from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** This type is used to provide the alternative shipping address for a buyer when using the **requestPurchaseQuote** mutation. */
export type AddressInput = {
  /**
   * The first line of the street address.
   *
   * **Maximum length**: 100 characters
   */
  addressLine1?: string | null | undefined;
  /**
   * This optional field is used to provide the second line of the street address if applicable. The second line of the street address is generally used to provide apartment or suite number.
   *
   * **Maximum length**: 100 characters
   */
  addressLine2?: string | null | undefined;
  /**
   * The city of the street address.
   *
   * **Maximum length**: 50 characters
   */
  city?: string | null | undefined;
  /** The two-letter code representing the country of the street address. */
  country?: string | null | undefined;
  /**
   * The email address associated with the buyer (if applicable). A valid email format must be used.
   *
   * **Maximum length**: 254 characters
   */
  email?: string | null | undefined;
  /**
   * The phone number associated with the street address (if applicable).
   *
   * **Note**: The value must consist of numeric characters and may include symbols such as +, -, and spaces.
   *
   * **Maximum length**: 20 characters
   */
  phone?: string | null | undefined;
  /**
   * The postal code of the street address.
   *
   * **Maximum length**: 20 characters
   */
  postalCode?: string | null | undefined;
  /**
   * The state or province of the street address.
   *
   * **Maximum length**: 50 characters
   */
  stateOrProvince?: string | null | undefined;
};

/** This type is used to express a monetary amount in a specific currency. */
export type AmountInput = {
  /** A three-letter ISO 4217 code that indicates the currency of the amount in the **value** field. */
  currency: CurrencyAlpha3Code;
  /** The monetary amount, in the currency specified by the **currency** field. */
  value: string;
};

/** This input type defines the payload for the **appendSellerReturnResponseRule** mutation which is used to create a single return-to-address rule. The status of new rule will be `ENABLED` by default. */
export type AppendSellerReturnResponseRuleInput = {
  /** This object provides business conditions that trigger the rule. */
  conditionSet: ReturnRuleConditionSetInput;
  /** This enumerated value is the marketplace where the item is **listed/published** (for example, EBAY_US, EBAY_DE, EBAY_GB). All listings published on this marketplace inherit these preferences. */
  listingMarketplace: ListingMarketplace;
  /**
   * The unique name of the rule.
   *
   * **Requirements:**
   * - the name must be unique. No two rules can have the same name.
   * - the name must use characters from the following set: [A-Z, a-z, 0-9, hyphen(-), underscore(_), period(.), colon(:), comma(,), apostrophe(')]
   *
   * **Format**: Alphanumeric
   * **Maximum length**: 100 characters
   */
  name: string;
  /** This enumerated values indicates the type of the automation return rule response strategy. */
  responseStrategy: ReturnResponseStrategyInput;
};

/**
 * This input type defines the payload for the **appendSellerReturnToAddressRule** mutation and is used to create a single return location rule. The status of new rule will be `ENABLED` by default.
 *
 * **Note**: Any *ReturnToAddress* rules must include **returnAddressRoute**.
 */
export type AppendSellerReturnToAddressRuleInput = {
  /** The address routing strategy for returns. */
  addressRoute: ReturnToAddressRouteInput;
  /** This object provides business conditions that trigger the rule. */
  conditionSet: ReturnRuleConditionSetInput;
  /** This enumerated value is the marketplace where the item is listed or published (for example, EBAY_US, EBAY_DE, EBAY_UK). All listings published on this marketplace inherit these preferences. */
  listingMarketplace: ListingMarketplace;
  /**
   * The unique name of the rule.
   *
   * **Requirements:**
   * - the name must be unique. No two rules can have the same name.
   * - the name must use characters from the following set: [A-Z, a-z, 0-9, hyphen(-), underscore(_), period(.), colon(:), comma(,), apostrophe(')]
   *
   * **Format**: Alphanumeric
   * **Maximum length**: 100 characters
   */
  name: string;
};

/** This input type defines the payload for the **approveContractCancellation** mutation. It specifies the contract cancellation to approve and optionally relists all items. */
export type ApproveContractCancellationInput = {
  /** The unique identifier of the contract cancellation to approve. */
  cancellationId: string | number;
  /**
   * This boolean field is used to control whether or not to automatically relist all line items from the cancelled purchase quote.
   *
   * **Note**: This boolean must be `false` if the contract cancellation reason is `OUT_OF_STOCK`.
   *
   * **Default**: `false`
   */
  relistAllItems?: boolean;
};

/** This input type defines the payload for the **approveReturn** mutation, which allows the seller to approve a return. In order to use this mutation, the user must have permission to access and approve the specified return. */
export type ApproveReturnInput = {
  /**
   * An optional message from the seller to the buyer regarding the overall approval. The message is stored as provided and not localized.
   *
   * **Maximum length**: 500 characters
   */
  approvalNote?: string | null | undefined;
  /** The unique identifier of the return request to approve. This must be a valid return request that the user has permission to access and approve. */
  returnId: string | number;
};

/** This input type defines the payload for the **attachReturnShipmentLabel** mutation is used to attach label for the return shipment. */
export type AttachReturnShipmentLabelInput = {
  /** The unique identifier of the Return for which the shipping label information is being provided. This must be a valid return ID that the user has permission to access. */
  returnId: string | number;
  /** This field is used to provide a return shipment label for the return shipment. */
  returnShipmentLabels: Array<ReturnShipmentLabelInput>;
};

/** This type is used to add or delete an item commitment tag for up to 100 item commitments. */
export type BulkUpdateItemCommitmentTagsInput = {
  /**
   * This array is used to add or delete an item commitment tag for up to 100 item commitments.
   *
   * **Maximum number of item commitments**: 100
   */
  itemCommitmentTagUpdates: Array<UpdateItemCommitmentTagInput>;
};

/** The base request type for the **bulkUpdateOrderTags** mutation is used to update order tags. */
export type BulkUpdateOrderTagsInput = {
  /** This array is used to provide updates to one or more order tags. */
  updates: Array<UpdateOrderTagInput>;
};

/** The base input type used for the **bulkUpdatePurchaseQuotes** mutation. */
export type BulkUpdatePurchaseQuotesInput = {
  /**
   * This array is used to provide updates on up to 100 purchase quotes.
   *
   * **Note**: A separate node is required for each purchase quote being updated.
   */
  updates: Array<UpdatePurchaseQuoteInput>;
};

/** The base request type for the **commitToPurchase** mutation. This type is used to define the information needed for creating a commitment for a listing. This includes the item ID of the item the buyer wishes to purchase, as well as the price and quantity of the item. Additional information, such as user consent and adult verification, may also be required as applicable. */
export type CommitToPurchaseInput = {
  /** The unique identifier of the item the buyer wishes to purchase. If the item is part of a multi-SKU listing, the identifier of the variation is required. */
  itemId: string | number;
  /** The Buy It Now price of the item the buyer wishes to purchase. The item commitment will only be created if the item's price matches this value at the time of processing. If the item's price has changed, or this value does not match the Buy It Now price of the item, an error will be returned and the item commitment will not be created. */
  price: AmountInput;
  /**
   * The number of units requested by the buyer. This value can not exceed the available quantity of the listing.
   *
   * **Default**: 1
   */
  quantity?: number | null | undefined;
  /**
   * This boolean specifies if the buyer gives their consent to buy an item. This field is required if the item is in a category that requires user consent. If `true`, this boolean confirms that the buyer has read and agrees to eBay's privacy policy. If this field is `false` and the item category requires user consent, an error will occur.
   *
   * **Default**: false
   */
  userConsentReceived?: boolean | null | undefined;
  /**
   * This boolean specifies if the buyer can bid on adult-only items. This field is required if the item is in a category that requires adult verification. If `true`, this field confirms that the buyer has been verified as an adult. If this field is `false` and the item category requires adult verification, an error will occur.
   *
   * **Default**: false
   */
  userVerifiedAsAdult?: boolean | null | undefined;
};

/**
 * This input type represents filters to narrow the set of contract cancellations returned.
 *
 * **Note**: All filters are combined with logical AND.
 */
export type ContractCancellationFilterInput = {
  /**
   * Filter by creation date range.
   *
   * **Default**: last 30 days
   */
  createdBetween?: DateTimeRangeInput | null | undefined;
  /**
   * Filter by contract cancellation status types.
   *
   * **Default**: `[AWAITING_ACTION_FROM_SELLER]`, to highlight open cancellations
   */
  statuses?: Array<ContractCancellationStatusFilterPreset> | null | undefined;
};

/**
 * This input type provides filtering and sorting parameters for the first page of a contract cancellations query.
 *
 * **Note**: The same filters and sort order are also used when returning subsequent pages using cursor-based pagination.
 */
export type ContractCancellationInitialPageInput = {
  /**
   * This object specifies filtering options for contract cancellations.
   *
   * **Default**: Returns all requested cancellations created in the last 30 days
   */
  filter: ContractCancellationFilterInput;
  /**
   * This object specifies sorting options for contract cancellations. Ascending sorts by `REQUEST_DATE` from oldest to newest.
   *
   * **Default**: sort by `REQUEST_DATE` in ascending order
   */
  sort: ContractCancellationSortInput;
};

/** This input type defines the payload for the **contractCancellation** query, which is used to retrieve information about a contract cancellation. */
export type ContractCancellationInput = {
  /** The unique identifier of the contract cancellation to be retrieved. */
  cancellationId: string | number;
};

/**
 * This enumerated type provides reasons for seller cancellation of an order.
 *
 * **Note**: Additional values may be added to this enumerated type in the future; clients should handle unrecognized values gracefully.
 *
 * Client implementation guidelines:
 * - Include a default or fallback case when switching on these values
 * - Do not assume this list is exhaustive
 * - New values may be added without a major version change
 * - Persist the raw string value to preserve unknown future values
 *
 * Example:
 * \`\`\`typescript
 * switch (reason) {
 * case 'BUYER_REQUESTED':
 * // handle...
 * case 'OUT_OF_STOCK':
 * // handle...
 * default:
 * // handle unknown future values gracefully
 * }
 * \`\`\`
 */
export type ContractCancellationSellerReasonInput =
  /** This value indicates that the buyer requested that the seller initiate the order cancellation. */
  | 'BUYER_REQUESTED'
  /** This value indicates that the seller cancelled the contract due to being out of stock of the item. */
  | 'OUT_OF_STOCK'
  /** This value indicates that the seller cancelled the contract due to issues with the buyer's shipping address. */
  | 'SHIPPING_ADDRESS_ISSUES'
  /** This value indicates that the seller cancelled the contract due to the contract remaining unpaid. */
  | 'UNPAID_CONTRACT';

/**
 * This enumerated type provides values for contract cancellations sorting criteria.
 *
 * **Note**: Additional sort fields may be added in the future; clients should handle unrecognized values gracefully.
 */
export type ContractCancellationSortField =
  /** This value indicates that contract cancellations will be sorted according to request date timestamp. */
  | 'REQUESTED_AT';

/** This input type is used to define the filter and sort direction for contract cancellations. */
export type ContractCancellationSortInput = {
  /**
   * Specifies the field by which the contract cancellations are sorted.
   *
   * **Default**: Sorts by the requested date
   */
  sortField?: ContractCancellationSortField | null | undefined;
  /**
   * Specifies the sort direction of the contract cancellations returned in the result.
   *
   * **Default**: `ASC`
   */
  sortOrder?: SortOrder | null | undefined;
};

/**
 * This enumerated type provides values for filtering contract cancellations by status.
 *
 * **Note**: Additional values may be added in the future; clients should handle unrecognized values gracefully.
 */
export type ContractCancellationStatusFilterPreset =
  /** This valus is used to retrieve open contract cancellations that are awaiting an action from the seller. */
  | 'AWAITING_ACTION_FROM_SELLER'
  /** This valus is used to retrieve completed/closed contract cancellations. */
  | 'COMPLETED'
  /** This valus is used to retrieve contract cancellation requests that were declined. */
  | 'DECLINED'
  /** This valus is used to retrieve approved cancellation requests that are awaiting processing or a refund is in progress. */
  | 'PENDING';

/** This enumerated type contains a list of ISO 3166 standard two-letter codes that represent countries around the world. */
export type CountryAlpha2Code =
  /** Andorra. */
  | 'AD'
  /** United Arab Emirates. */
  | 'AE'
  /** Afghanistan. */
  | 'AF'
  /** Antigua and Barbuda. */
  | 'AG'
  /** Anguilla. */
  | 'AI'
  /** Albania. */
  | 'AL'
  /** Armenia. */
  | 'AM'
  /** Angola. */
  | 'AO'
  /** Antarctica. */
  | 'AQ'
  /** Argentina. */
  | 'AR'
  /** American Samoa. */
  | 'AS'
  /** Austria. */
  | 'AT'
  /** Australia. */
  | 'AU'
  /** Aruba. */
  | 'AW'
  /** Aland Islands. */
  | 'AX'
  /** Azerbaijan. */
  | 'AZ'
  /** Bosnia and Herzegovina. */
  | 'BA'
  /** Barbados. */
  | 'BB'
  /** Bangladesh. */
  | 'BD'
  /** Belgium. */
  | 'BE'
  /** Burkina Faso. */
  | 'BF'
  /** Bulgaria. */
  | 'BG'
  /** Bahrain. */
  | 'BH'
  /** Burundi. */
  | 'BI'
  /** Benin. */
  | 'BJ'
  /** Burundi. */
  | 'BL'
  /** Bermuda. */
  | 'BM'
  /** Brunei Darussalam. */
  | 'BN'
  /** Bolivia. */
  | 'BO'
  /** Bonaire, Sint Eustatius and Saba. */
  | 'BQ'
  /** Brazil. */
  | 'BR'
  /** Bahamas. */
  | 'BS'
  /** Bhutan. */
  | 'BT'
  /** Bouvet Island. */
  | 'BV'
  /** Botswana. */
  | 'BW'
  /** Belarus. */
  | 'BY'
  /** Belize. */
  | 'BZ'
  /** Canada. */
  | 'CA'
  /** Cocos (Keeling) Islands. */
  | 'CC'
  /** Congo, The Democratic Republic of the. */
  | 'CD'
  /** Central African Republic. */
  | 'CF'
  /** Congo. */
  | 'CG'
  /** Switzerland. */
  | 'CH'
  /** Cote d'Ivoire. */
  | 'CI'
  /** Cook Islands. */
  | 'CK'
  /** Chile. */
  | 'CL'
  /** Cameroon. */
  | 'CM'
  /** China. */
  | 'CN'
  /** Colombia. */
  | 'CO'
  /** Costa Rica. */
  | 'CR'
  /** Cape Verde. */
  | 'CV'
  /** Curaçao. */
  | 'CW'
  /** Christmas Island. */
  | 'CX'
  /** Cyprus. */
  | 'CY'
  /** Czech Republic. */
  | 'CZ'
  /** Germany. */
  | 'DE'
  /** Djibouti. */
  | 'DJ'
  /** Denmark. */
  | 'DK'
  /** Dominica. */
  | 'DM'
  /** Dominican Republic. */
  | 'DO'
  /** Algeria. */
  | 'DZ'
  /** Ecuador. */
  | 'EC'
  /** Estonia. */
  | 'EE'
  /** Egypt. */
  | 'EG'
  /** Western Sahara. */
  | 'EH'
  /** Eritrea. */
  | 'ER'
  /** Spain. */
  | 'ES'
  /** Ethiopia. */
  | 'ET'
  /** Finland. */
  | 'FI'
  /** Fiji. */
  | 'FJ'
  /** Falkland Islands (Malvinas). */
  | 'FK'
  /** Federated States of Micronesia. */
  | 'FM'
  /** Faroe Islands. */
  | 'FO'
  /** France. */
  | 'FR'
  /** Gabon. */
  | 'GA'
  /** United Kingdom. */
  | 'GB'
  /** Grenada. */
  | 'GD'
  /** Georgia. */
  | 'GE'
  /** French Guiana. */
  | 'GF'
  /** Guernsey. */
  | 'GG'
  /** Ghana. */
  | 'GH'
  /** Gibraltar. */
  | 'GI'
  /** Greenland. */
  | 'GL'
  /** Gambia. */
  | 'GM'
  /** Guinea. */
  | 'GN'
  /** Guadeloupe. */
  | 'GP'
  /** Equatorial Guinea. */
  | 'GQ'
  /** Greece. */
  | 'GR'
  /** South Georgia and the South Sandwich Islands. */
  | 'GS'
  /** Guatemala. */
  | 'GT'
  /** Guam. */
  | 'GU'
  /** Guinea-Bissau. */
  | 'GW'
  /** Guyana. */
  | 'GY'
  /** Hong Kong. */
  | 'HK'
  /** Heard Island and McDonald Islands. */
  | 'HM'
  /** Honduras. */
  | 'HN'
  /** Croatia. */
  | 'HR'
  /** Haiti. */
  | 'HT'
  /** Hungary. */
  | 'HU'
  /** Indonesia. */
  | 'ID'
  /** Ireland. */
  | 'IE'
  /** Israel. */
  | 'IL'
  /** Isle of Man. */
  | 'IM'
  /** India. */
  | 'IN'
  /** British Indian Ocean Territory. */
  | 'IO'
  /** Iraq. */
  | 'IQ'
  /** Iceland. */
  | 'IS'
  /** Italy. */
  | 'IT'
  /** Jersey. */
  | 'JE'
  /** Jamaica. */
  | 'JM'
  /** Jordan. */
  | 'JO'
  /** Japan. */
  | 'JP'
  /** Kenya. */
  | 'KE'
  /** Kyrgyzstan. */
  | 'KG'
  /** Cambodia. */
  | 'KH'
  /** Kiribati. */
  | 'KI'
  /** Comoros. */
  | 'KM'
  /** Saint Kitts and Nevis. */
  | 'KN'
  /** Republic of Korea. */
  | 'KR'
  /** Kuwait. */
  | 'KW'
  /** Cayman Islands. */
  | 'KY'
  /** Kazakhstan. */
  | 'KZ'
  /** Lao People's Democratic Republic. */
  | 'LA'
  /** Lebanon. */
  | 'LB'
  /** Saint Lucia. */
  | 'LC'
  /** Liechtenstein. */
  | 'LI'
  /** Sri Lanka. */
  | 'LK'
  /** Liberia. */
  | 'LR'
  /** Lesotho. */
  | 'LS'
  /** Lithuania. */
  | 'LT'
  /** Luxembourg. */
  | 'LU'
  /** Latvia. */
  | 'LV'
  /** Libyan Arab Jamahiriya. */
  | 'LY'
  /** Morocco. */
  | 'MA'
  /** Monaco. */
  | 'MC'
  /** Republic of Moldova. */
  | 'MD'
  /** Montenegro. */
  | 'ME'
  /** SAINT MARTIN */
  | 'MF'
  /** Madagascar. */
  | 'MG'
  /** Marshall Islands. */
  | 'MH'
  /** The Former Yugoslav Republic of Macedonia. */
  | 'MK'
  /** Mali. */
  | 'ML'
  /** Myanmar. */
  | 'MM'
  /** Mongolia. */
  | 'MN'
  /** Macao. */
  | 'MO'
  /** Northern Mariana Islands. */
  | 'MP'
  /** Martinique. */
  | 'MQ'
  /** Mauritania. */
  | 'MR'
  /** Montserrat. */
  | 'MS'
  /** Malta. */
  | 'MT'
  /** Mauritius. */
  | 'MU'
  /** Maldives. */
  | 'MV'
  /** Malawi. */
  | 'MW'
  /** Mexico. */
  | 'MX'
  /** Malaysia. */
  | 'MY'
  /** Mozambique. */
  | 'MZ'
  /** Namibia. */
  | 'NA'
  /** New Caledonia. */
  | 'NC'
  /** Niger. */
  | 'NE'
  /** Norfolk Island. */
  | 'NF'
  /** Nigeria. */
  | 'NG'
  /** Nicaragua. */
  | 'NI'
  /** Netherlands. */
  | 'NL'
  /** Norway. */
  | 'NO'
  /** Nepal. */
  | 'NP'
  /** Nauru. */
  | 'NR'
  /** Niue. */
  | 'NU'
  /** New Zealand. */
  | 'NZ'
  /** Oman. */
  | 'OM'
  /** Panama. */
  | 'PA'
  /** Peru. */
  | 'PE'
  /** French Polynesia. Includes Tahiti. */
  | 'PF'
  /** Papua New Guinea. */
  | 'PG'
  /** Philippines. */
  | 'PH'
  /** Pakistan. */
  | 'PK'
  /** Poland. */
  | 'PL'
  /** Saint Pierre and Miquelon. */
  | 'PM'
  /** Pitcairn. */
  | 'PN'
  /** Puerto Rico. */
  | 'PR'
  /** Palestinian territory, Occupied. */
  | 'PS'
  /** Portugal. */
  | 'PT'
  /** Palau. */
  | 'PW'
  /** Paraguay. */
  | 'PY'
  /** Qatar. */
  | 'QA'
  /** Reunion. */
  | 'RE'
  /** Romania. */
  | 'RO'
  /** Serbia. */
  | 'RS'
  /** Russian Federation. */
  | 'RU'
  /** Rwanda. */
  | 'RW'
  /** Saudi Arabia. */
  | 'SA'
  /** Solomon Islands. */
  | 'SB'
  /** Seychelles. */
  | 'SC'
  /** Sweden. */
  | 'SE'
  /** Singapore. */
  | 'SG'
  /** Saint Helena. */
  | 'SH'
  /** Slovenia. */
  | 'SI'
  /** Svalbard and Jan Mayen. */
  | 'SJ'
  /** Slovakia. */
  | 'SK'
  /** Sierra Leone. */
  | 'SL'
  /** San Marino. */
  | 'SM'
  /** Senegal. */
  | 'SN'
  /** Somalia. */
  | 'SO'
  /** Suriname. */
  | 'SR'
  /** Sao Tome and Principe. */
  | 'ST'
  /** El Salvador. */
  | 'SV'
  /** Sint Maarten. */
  | 'SX'
  /** Swaziland. */
  | 'SZ'
  /** Turks and Caicos Islands. */
  | 'TC'
  /** Chad. */
  | 'TD'
  /** French Southern Territories. */
  | 'TF'
  /** Togo. */
  | 'TG'
  /** Thailand. */
  | 'TH'
  /** Tajikistan. */
  | 'TJ'
  /** Tokelau. */
  | 'TK'
  /** Tokelau. */
  | 'TL'
  /** Turkmenistan. */
  | 'TM'
  /** Tunisia. */
  | 'TN'
  /** Tonga. */
  | 'TO'
  /** Turkey. */
  | 'TR'
  /** Trinidad and Tobago. */
  | 'TT'
  /** Tuvalu. */
  | 'TV'
  /** Taiwan, Province of China. */
  | 'TW'
  /** Tanzania, United Republic of. */
  | 'TZ'
  /** Ukraine. */
  | 'UA'
  /** Uganda. */
  | 'UG'
  /** United States Minor Outlying Islands. */
  | 'UM'
  /** United States. */
  | 'US'
  /** Uruguay. */
  | 'UY'
  /** Uzbekistan. */
  | 'UZ'
  /** Holy See (Vatican City state). */
  | 'VA'
  /** Saint Vincent and the Grenadines. */
  | 'VC'
  /** Venezuela. */
  | 'VE'
  /** Virgin Islands, British. */
  | 'VG'
  /** Virgin Islands, U.S. */
  | 'VI'
  /** Vietnam. */
  | 'VN'
  /** Vanuatu. */
  | 'VU'
  /** Wallis and Futuna. */
  | 'WF'
  /** Samoa. */
  | 'WS'
  /** Yemen. */
  | 'YE'
  /** Mayotte. */
  | 'YT'
  /** South Africa. */
  | 'ZA'
  /** Zambia. */
  | 'ZM'
  /** Zimbabwe. */
  | 'ZW';

/** This input type defines the payload for the **createItemCommitmentCancellation** mutation, identifying the item commitment to cancel, providing a reason, and whether to relist. */
export type CreateItemCommitmentCancellationInput = {
  /** An enumerated value that indicates the reason for canceling the commitment (for example, `OUT_OF_STOCK` or `BUYER_REQUESTED`). */
  contractCancellationReason: ContractCancellationSellerReasonInput;
  /** The unique identifier of the item commitment to be cancelled. */
  itemCommitmentId: string | number;
  /**
   * This boolean field is used to indicate whether or not the line item(s) in the cancellation request should be relisted.
   *
   * **Note**: The value of this field must be `false` if the **contractCancellationReason** is `OUT_OF_STOCK`.
   *
   * **Default**: `false`
   */
  relistItem?: boolean;
};

/** This input type defines the payload for the **createOrderCancellation** mutation, identifying the order to cancel, providing a reason, and whether to relist all items. */
export type CreateOrderCancellationInput = {
  /** The reason for canceling the order (for example, `OUT_OF_STOCK` or `BUYER_REQUESTED`). */
  contractCancellationReason: ContractCancellationSellerReasonInput;
  /** The unique identifier of the order to cancel. */
  orderId: string | number;
  /**
   * This boolean field controls whether or not to relist all line items from the canceled order.
   *
   * **Note**: This value must be `false` if the **contractCancellationReason** is set to `OUT_OF_STOCK`.
   *
   * **Default**: `false`
   */
  relistAllItems?: boolean;
};

/** This input type defines the payload for the **createPurchaseQuoteCancellation** mutation, identifying the purchase quote to cancel, providing a reason, and whether to relist all items. */
export type CreatePurchaseQuoteCancellationInput = {
  /** An enumerated value that provides the reason for canceling the purchase quote (for example, `OUT_OF_STOCK` or `BUYER_REQUESTED`). */
  contractCancellationReason: ContractCancellationSellerReasonInput;
  /** The unique identifier of the purchase quote to cancel. */
  purchaseQuoteId: string | number;
  /**
   * This boolean field controls whether or not to relist all line items from the canceled purchase quote.
   *
   * **Note**: This value must be `false` if the **contractCancellationReason** is set to `OUT_OF_STOCK`.
   *
   * **Default**: `false`
   */
  relistAllItems?: boolean;
};

/** This input is used by seller to create a new purchase quote when using the **createPurchaseQuote** mutation. */
export type CreatePurchaseQuoteInput = {
  /**
   * This boolean field is used to control whether or not the seller should receive an email copy of the new purchase quote sent to the buyer. If this field is included and set to 'true', the seller will receive a copy of the new purchase quote in their eBay Inbox.
   *
   * **Default value**: false
   */
  emailCopyToSeller?: boolean | null | undefined;
  /** This array is used to provide two or more item commitment identifiers that will become a part of the new purchase quote. A comma is used as a delimiter for each item commitment identifier. */
  lineItems: Array<PurchaseQuoteItemInput>;
  /** This object is used to add or modify available shipping or pickup logistics options provided by the seller. */
  logisticsOptions: PurchaseQuoteLogisticsOptionInput;
  /**
   * This field allows the seller to provide a custom message to the buyer regarding the new purchase quote.
   *
   * **Maximum length**: 512 characters
   */
  messageToBuyer?: string | null | undefined;
  /** This object is used to add or modify handling charges and/or a shipping discount for a purchase quote. */
  total?: PurchaseQuoteTotalsInput | null | undefined;
};

/**
 * This enumerated type provides ISO 4217 three-letter currency codes. Each code represents an officially recognized national or supranational currency.
 *
 * **Note**: A supranational currency is a monetary unit issued or managed by a multi-country union or a central authority, rather than by a single country (for example, the euro).
 */
export type CurrencyAlpha3Code =
  /** This three-letter code indicates the currency is the United Arab Emirates Dirham. */
  | 'AED'
  /** This three-letter code indicates the currency is the Afghan Afghani. */
  | 'AFN'
  /** This three-letter code indicates the currency is the Albanian Lek. This value replaced ALK code. */
  | 'ALL'
  /** This three-letter code indicates the currency is the Armenian Dram. */
  | 'AMD'
  /** This three-letter code indicates the currency is the Angolan Kwanza. */
  | 'AOA'
  /** This three-letter code indicates the currency is the Argentine peso. */
  | 'ARS'
  /** This three-letter code indicates the currency is the Australian dollar. */
  | 'AUD'
  /** This three-letter code indicates the currency is the Aruban florin. */
  | 'AWG'
  /** This three-letter code indicates the currency is the Azerbaijani manat. */
  | 'AZN'
  /** This three-letter code indicates the currency is the Bosnia and Herzegovina Convertible Mark. */
  | 'BAM'
  /** This three-letter code indicates the currency is the Barbadian dollar. */
  | 'BBD'
  /** This three-letter code indicates the currency is the Bangladesh taka. */
  | 'BDT'
  /** This three-letter code indicates the currency is the Bulgarian lev. */
  | 'BGN'
  /** This three-letter code indicates the currency is the Bahraini dinar. */
  | 'BHD'
  /** This three-letter code indicates the currency is the Burundian franc. */
  | 'BIF'
  /** This three-letter code indicates the currency is the Bermudian dollar. */
  | 'BMD'
  /** This three-letter code indicates the currency is the Brunei Dollar. */
  | 'BND'
  /** This three-letter code indicates the currency is the Boliviano (the currency of Bolivia). */
  | 'BOB'
  /** This three-letter code indicates the currency is the Brazilian real. */
  | 'BRL'
  /** This three-letter code indicates the currency is the Bahamian dollar. */
  | 'BSD'
  /** This three-letter code indicates the currency is the Bhutanese ngultrum. */
  | 'BTN'
  /** This three-letter code indicates the currency is the Botswana Pula. */
  | 'BWP'
  /** This three-letter code indicates the currency is the Belarusian Ruble. */
  | 'BYN'
  /** This three-letter code indicates the currency is the Belize Dollar. */
  | 'BZD'
  /** This three-letter code indicates the currency is the Canadian Dollar. */
  | 'CAD'
  /** This three-letter code indicates the currency is the Congolese Franc (official currency of the Democratic Republic of the Congo) . */
  | 'CDF'
  /** This three-letter code indicates the currency is the Swiss Franc. */
  | 'CHF'
  /** This three-letter code indicates the currency is the Chilean peso. */
  | 'CLP'
  /** This three-letter code indicates the currency is the Chinese yuan (also known as renminbi). */
  | 'CNY'
  /** This three-letter code indicates the currency is the Colombian Peso. */
  | 'COP'
  /** This three-letter code indicates the currency is the Costa Rican colon. */
  | 'CRC'
  /** This three-letter code indicates the currency is the Cuban Peso. */
  | 'CUP'
  /** This three-letter code indicates the currency is the Cape Verdean escudo (official currency of Cabo Verde island). */
  | 'CVE'
  /** This three-letter code indicates the currency is the Czech Koruna. */
  | 'CZK'
  /** This three-letter code indicates the currency is the Djiboutian franc. */
  | 'DJF'
  /** This three-letter code indicates the currency is the Danish krone (official currency of Denmark, Greenland, and the Faroe Islands). */
  | 'DKK'
  /** This three-letter code indicates the currency is the Dominican Peso (official currency of the Dominican Republic). */
  | 'DOP'
  /** This three-letter code indicates the currency is the Algerian Dinar. */
  | 'DZD'
  /** This three-letter code indicates the currency is the Egyptian Pound. */
  | 'EGP'
  /** This three-letter code indicates the currency is the Eritrean nakfa. */
  | 'ERN'
  /** This three-letter code indicates the currency is the Ethiopian Birr. */
  | 'ETB'
  /** This three-letter code indicates the currency is the Euro, the currency used by countries in the European Union. */
  | 'EUR'
  /** This three-letter code indicates the currency is the Fijian dollar. */
  | 'FJD'
  /** This three-letter code indicates the currency is the Falkland Islands Pound, which is pegged to the British Pound Sterling (GBP). */
  | 'FKP'
  /** This three-letter code indicates the currency is the British Pound Sterling (also known as Great British Pound). */
  | 'GBP'
  /** This three-letter code indicates the currency is the Georgian lari. */
  | 'GEL'
  /** This three-letter code indicates the currency is the Ghana Cedi. */
  | 'GHS'
  /** This three-letter code indicates the currency is the Gibraltar Pound, which is pegged to the British Pound Sterling (GBP). */
  | 'GIP'
  /** This three-letter code indicates the currency is the Gambian dalasi (official currency of The Gambia). */
  | 'GMD'
  /** This three-letter code indicates the currency is the Guinean Franc (official currency of Guinea). */
  | 'GNF'
  /** This three-letter code indicates the currency is the Guatemalan Quetzal. */
  | 'GTQ'
  /** This three-letter code indicates the currency is the Guyanese Dollar. */
  | 'GYD'
  /** This three-letter code indicates the currency is the Hong Kong dollar. */
  | 'HKD'
  /** This three-letter code indicates the currency is the Honduran lempira. */
  | 'HNL'
  /** This three-letter code indicates the currency is the Haitian gourde. */
  | 'HTG'
  /** This three-letter code indicates the currency is the Hungarian forint. Hungary is a EU country, but is not using the Euro. */
  | 'HUF'
  /** This three-letter code indicates the currency is the Indonesian Rupiah. */
  | 'IDR'
  /** This three-letter code indicates the currency is the Israeli Shekel. */
  | 'ILS'
  /** This three-letter code indicates the currency is the Indian Rupee. */
  | 'INR'
  /** This three-letter code indicates the currency is the Iraqi dinar. */
  | 'IQD'
  /** This three-letter code indicates the currency is the Iranian Rial. */
  | 'IRR'
  /** This three-letter code indicates the currency is the Icelandic Króna. */
  | 'ISK'
  /** This three-letter code indicates the currency is the Jamaican dollar. */
  | 'JMD'
  /** This three-letter code indicates the currency is the Jordanian dinar. */
  | 'JOD'
  /** This three-letter code indicates the currency is the Japanese Yen. */
  | 'JPY'
  /** This three-letter code indicates the currency is the Kenyan Shilling. */
  | 'KES'
  /** This three-letter code indicates the currency is the Kyrgyzstani som. */
  | 'KGS'
  /** This three-letter code indicates the currency is the Cambodian riel. */
  | 'KHR'
  /** This three-letter code indicates the currency is the Comoro Franc (the official currency of the Comoros islands in East Africa). */
  | 'KMF'
  /** This three-letter code indicates the currency is the South Korean won. */
  | 'KRW'
  /** This three-letter code indicates the currency is the Kuwaiti dinar. */
  | 'KWD'
  /** This three-letter code indicates the currency is the Cayman Islands Dollar. */
  | 'KYD'
  /** This three-letter code indicates the currency is the Kazakhstani tenge. */
  | 'KZT'
  /** This three-letter code indicates the currency is the Laotian kip. */
  | 'LAK'
  /** This three-letter code indicates the currency is the Lebanese Pound. */
  | 'LBP'
  /** This three-letter code indicates the currency is the Sri Lankan Rupee. */
  | 'LKR'
  /** This three-letter code indicates the currency is the Liberian Dollar. */
  | 'LRD'
  /** This three-letter code indicates the currency is the Lesotho loti (the official currency of the Kingdom of Lesotho). */
  | 'LSL'
  /** This three-letter code indicates the currency is the Libyan Dinar. */
  | 'LYD'
  /** This three-letter code indicates the currency is the Moroccan Dirham. */
  | 'MAD'
  /** This three-letter code indicates the currency is the Moldovan Leu. */
  | 'MDL'
  /** This three-letter code indicates the currency is the Malagasy Ariary (the official currency of Madagascar). */
  | 'MGA'
  /** This three-letter code indicates the currency is the Macedonian Denar (the official currency of North Macedonia). */
  | 'MKD'
  /** This three-letter code indicates the currency is the Myanmar Kyat. */
  | 'MMK'
  /** This three-letter code indicates the currency is the Mongolian Tögrög. */
  | 'MNT'
  /** This three-letter code indicates the currency is the Macanese Pataca (the official currency of Macau). */
  | 'MOP'
  /** This three-letter code indicates the currency is the Mauritanian ouguiya. */
  | 'MRU'
  /** This three-letter code indicates the currency is the Mauritian rupee (the official currency of Mauritius). */
  | 'MUR'
  /** This three-letter code indicates the currency is the Maldivian rufiyaa (the official currency of the Maldives). */
  | 'MVR'
  /** This three-letter code indicates the currency is the Malawian Kwacha. */
  | 'MWK'
  /** This three-letter code indicates the currency is the Mexican peso. */
  | 'MXN'
  /** This three-letter code indicates the currency is the Malaysian Ringgit. */
  | 'MYR'
  /** This three-letter code indicates the currency is the Mozambican metical. */
  | 'MZN'
  /** This three-letter code indicates the currency is the Namibian Dollar. */
  | 'NAD'
  /** This three-letter code indicates the currency is the Nigerian naira. */
  | 'NGN'
  /** This three-letter code indicates the currency is the Nicaraguan Córdoba Oro. */
  | 'NIO'
  /** This three-letter code indicates the currency is the Norwegian krone. */
  | 'NOK'
  /** This three-letter code indicates the currency is the Nepalese Rupee. */
  | 'NPR'
  /** This three-letter code indicates the currency is the New Zealand dollar. */
  | 'NZD'
  /** This three-letter code indicates the currency is the Omani rial. */
  | 'OMR'
  /** This three-letter code indicates the currency is the Panamanian Balboa. */
  | 'PAB'
  /** This three-letter code indicates the currency is the Peruvian Sol. */
  | 'PEN'
  /** This three-letter code indicates the currency is the Papua New Guinean kina. */
  | 'PGK'
  /** This three-letter code indicates the currency is the Philippine Peso. */
  | 'PHP'
  /** This three-letter code indicates the currency is the Pakistani Rupee. */
  | 'PKR'
  /** This three-letter code indicates the currency is the Polish zloty. */
  | 'PLN'
  /** This three-letter code indicates the currency is the Paraguayan guaraní. */
  | 'PYG'
  /** This three-letter code indicates the currency is the Qatari riyal. */
  | 'QAR'
  /** This three-letter code indicates the currency is the Romanian New Leu. */
  | 'RON'
  /** This three-letter code indicates the currency is the Serbian dinar. */
  | 'RSD'
  /** This three-letter code indicates the currency is the Russian Ruble. */
  | 'RUB'
  /** This three-letter code indicates the currency is the Rwandan franc. */
  | 'RWF'
  /** This three-letter code indicates the currency is the Saudi riyal. */
  | 'SAR'
  /** This three-letter code indicates the currency is the Solomon Islands dollar. */
  | 'SBD'
  /** This three-letter code indicates the currency is the Seychellois Rupee, the official currency of the Seychelles. */
  | 'SCR'
  /** This three-letter code indicates the currency is the Sudanese Pound. */
  | 'SDG'
  /** This three-letter code indicates the currency is the Swedish Krona. */
  | 'SEK'
  /** This three-letter code indicates the currency is the Singapore Dollar. */
  | 'SGD'
  /** This three-letter code indicates the currency is the Saint Helena Pound, the official currency in Saint Helena and Ascension Island . */
  | 'SHP'
  /** This three-letter code indicates the currency is the Sierra Leonean Leone. */
  | 'SLE'
  /** This three-letter code indicates the currency is the Somalian Shilling. */
  | 'SOS'
  /** This three-letter code indicates the currency is the Surinamese Dollar. */
  | 'SRD'
  /** This three-letter code indicates the currency is the South Sudanese Pound. */
  | 'SSP'
  /** This three-letter code indicates the currency is the São Tomé and Príncipe dobra. */
  | 'STN'
  /** This three-letter code indicates the currency is the Syrian Pound. */
  | 'SYP'
  /** This three-letter code indicates the currency is the  Eswatini Lilangeni, the official currency of Eswatini (formerly Swaziland). */
  | 'SZL'
  /** This three-letter code indicates the currency is the Thai Baht. */
  | 'THB'
  /** This three-letter code indicates the currency is the Tajikistani somoni. */
  | 'TJS'
  /** This three-letter code indicates the currency is the Turkmenistan manat. */
  | 'TMT'
  /** This three-letter code indicates the currency is the Tunisian Dinar. */
  | 'TND'
  /** This three-letter code indicates the currency is the Tongan paʻanga. */
  | 'TOP'
  /** This three-letter code indicates the currency is the Turkish lira. */
  | 'TRY'
  /** This three-letter code indicates the currency is the Trinidad and Tobago Dollar. */
  | 'TTD'
  /** This three-letter code indicates the currency is the New Taiwan dollar. */
  | 'TWD'
  /** This three-letter code indicates the currency is the Tanzanian Shilling. */
  | 'TZS'
  /** This three-letter code indicates the currency is the Ukrainian hryvnia. */
  | 'UAH'
  /** This three-letter code indicates the currency is the Ugandan shilling. */
  | 'UGX'
  /** This three-letter code indicates the currency is the United States dollar. */
  | 'USD'
  /** This three-letter code indicates the currency is the Uruguayan peso. */
  | 'UYU'
  /** This three-letter code indicates the currency is the Uzbekistani som. */
  | 'UZS'
  /** This three-letter code is no longer valid, and was replaced by VED to represent the Bolívar Digital, the official currency of Venezuela. */
  | 'VES'
  /** This three-letter code indicates the currency is the Vietnamese đồng. */
  | 'VND'
  /** This three-letter code indicates the currency is the Vanuatu vatu. */
  | 'VUV'
  /** This three-letter code indicates the currency is the Samoan tala. */
  | 'WST'
  /** This three-letter code indicates the currency is the Central African CFA franc, which is the official currency for six Central African countries that form the Economic and Monetary Community of Central Africa (CEMAC). */
  | 'XAF'
  /** This three-letter code indicates the currency is the Eastern Caribbean dollar, the official currency shared by eight island countries and territories in the Eastern Caribbean. */
  | 'XCD'
  /** This three-letter code refers to the West African CFA franc, which is the official currency for eight West African countries that form the West African Economic and Monetary Union (UEMOA). */
  | 'XOF'
  /** This three-letter code refers to the CFP franc (franc Pacifique or Pacific franc), the official currency used in three French overseas collectivities in the Pacific Ocean. */
  | 'XPF'
  /** This three-letter code indicates the currency is the Yemeni rial. */
  | 'YER'
  /** This three-letter code indicates the currency is the South African rand. */
  | 'ZAR'
  /** This three-letter code indicates the currency is the Zambian kwacha. */
  | 'ZMW';

/** This type is used to set the time range if a **dateRange** filter is used. All item commitments either created or updated within this time range are retrieved. */
export type DateTimeRangeInput = {
  /**
   * An ISO 8601 standard timestamp, using UTC time zone. All item commitments created or updated on this or before this date, and after or on the date in the **startDateTime** field are retrieved.
   *
   * **Note**: This date must be a later date than the date in the **startDateTime** field or an error will occur.
   *
   * **Format**: YYYY-MM-DDTHH:MM:SSZ
   *
   * **Example**: 2025-12-16T14:30:00Z
   */
  endDateTime: string;
  /**
   * An ISO 8601 standard timestamp, using UTC time zone. All item commitments created or updated on this or after this date, and before or on the date in the **endDateTime** field are retrieved.
   *
   * **Note**: This date must be an earlier date than the date in the **endDateTime** field or an error will occur.
   *
   * **Format**: YYYY-MM-DDTHH:MM:SSZ
   *
   * **Example**: 2025-12-12T14:30:00Z
   */
  startDateTime: string;
};

/** This input type provides the fulfillment details used to support and explain declining the cancellation. */
export type DeclineCancellationFulfillmentDetailsInput = {
  /** The tracking number provided by the shipping carrier for this fulfillment. */
  shipmentTrackingDetails?: Array<DeclineCancellationShipmentTrackingDetailsInput> | null | undefined;
  /** The optional timestamp when the seller shipped the item. */
  shippedAt?: string | null | undefined;
};

/** This input type provides the shipment tracking details for a declined cancellation. */
export type DeclineCancellationShipmentTrackingDetailsInput = {
  /**
   * The tracking number provided by the shipping carrier for this shipment. Ensure accuracy as the buyer will use this number to track the shipment and the number cannot be verified by eBay.
   *
   * Required if you include the **shippingCarrierCode** field.
   *
   * **Format**: Alphanumeric
   * **Maximum length**: 512 characters
   */
  shipmentTrackingNumber: string;
  /**
   * The code or identifier for the shipping carrier handling the shipment.
   *
   * Required if you include the **shipmentTrackingNumber** field.
   */
  shippingCarrierCode: string;
};

/** This input type defines the payload for the **declineContractCancellation** mutation. It specifies the cancellation to decline and optionally includes fulfillment information. */
export type DeclineContractCancellationInput = {
  /** The unique identifier of the contract cancellation request to decline. */
  cancellationId: string | number;
  /** Optional additional fulfillment details for the contract cancellation decline, such as the dates shipped and tracking information. */
  fulfillmentDetails?: DeclineCancellationFulfillmentDetailsInput | null | undefined;
};

/** This input type defines the payload for the **declineReturn** mutation which is used by the sender to decline a return with comments. */
export type DeclineReturnInput = {
  /**
   * The optional text to include in the reply (from the sender to the buyer) regarding the overall decline. The message is stored as provided and not localized.
   *
   * **Minimum length:** 1 character
   *
   * **Maximum length**: 500 characters
   */
  declinationNote?: string | null | undefined;
  /** The unique identifier of the return request to decline. This must be a valid return ID that the seller has permission to access. */
  returnId: string | number;
};

/**
 * This input type defines the payload for the **deleteSellerReturnRule** mutation, which deletes a rule. Once deleted:
 * - the rule is no longer active and will not be evaluated
 * - the rule cannot be modified or re-enabled
 */
export type DeleteSellerReturnRuleInput = {
  /**
   * The unique identifier of the rule to delete.
   *
   * **Note**: Deletion is permanent. Once deleted, the rule is no longer active, will not be evaluated, and cannot be modified or re-enabled.
   */
  ruleId: string | number;
};

/** The values in this enumeration type are used to indicate if the corresponding monetary amount is being shown in the buyer's or seller's currency. */
export type ExchangeAmountScenario =
  /** This value indicates that the corresponding monetary amount is being shown in the buyer's currency. */
  | 'BUYER_CURRENCY'
  /** This value indicates that the corresponding monetary amount is being shown in the seller's currency. */
  | 'SELLER_CURRENCY';

/** This enumerated types defines the supported document file extensions for uploads related to the inquiry process. Examples include evidence documents or shipping proofs. Only the listed formats are supported. */
export type FilenameExtension =
  /** This enum value indicates that the Microsoft Word document (.doc) format is supported. */
  | 'DOC'
  /** This enum value indicates that the Microsoft Word document (.docx) format is supported. */
  | 'DOCX'
  /** This enum value indicates that the GIF image format is supported. */
  | 'GIF'
  /** This enum value indicates that the JPEG image format is supported. */
  | 'JPG'
  /** This enum value indicates that the PDF document format is supported. */
  | 'PDF';

/** This type represents a shipping carrier used for order inquiry. It includes the eBay-standard carrier code and, when applicable, the name of an unsupported carrier. */
export type InquiryShipmentCarrierInput = {
  /** The eBay-standard code representing the shipping carrier. This value must match one of the supported eBay **carrierCodes**. If the carrier is not officially supported or recognized by eBay Marketplace, use the special value `UNSUPPORTED`. In that case, provide the carrier name in the **unsupportedCarrierName** field. */
  carrierCode: string;
  /**
   * The carrier name as provided by the user, when the carrier is not recognized by eBay Marketplace.
   *
   * **Note**: This field is only applicable if **carrierCode** is set to `UNSUPPORTED`.
   */
  unsupportedCarrierName?: string | null | undefined;
};

/** This type is used to provide carrier and tracking details for the shipment associated with an order inquiry. */
export type InquiryShipmentTrackingInput = {
  /** The standardized carrier code associated with the shipment (e.g., `UPS`, `USPS`, `FEDEX`). */
  shippingCarrier: InquiryShipmentCarrierInput;
  /**
   * The tracking number provided by the shipping carrier.
   *
   * **Maximum length**: 500
   */
  trackingNumber: string;
};

/** This input type is used to specify up to 100 item commitment identifiers to retrieve those item commitments. */
export type ItemCommitmentsByIdsInput = {
  /** This array accepts up to 100 item commitment identifiers, each delimited by a comma. */
  itemCommitmentIds: Array<string | number>;
};

/** This type is used when the **dateRange** filter is used in a query. A starting and ending time sets the date range, and all item commitments either created or updated within this time range are retrieved. */
export type ItemCommitmentsDateRangeInput = {
  /** This object is used to set the time range. All item commitments either created or updated within this time range are retrieved. */
  dateTimeRange: DateTimeRangeInput;
  /**
   * The enumeration value here controls whether retrieved item commitments are item commitments that were created within this date range or updated within this date range. The supported values are:
   * - `CREATED`
   * - `UPDATED`
   */
  dateType: ItemCommitmentsDateType;
};

/** This enumeration type list the values that can be used in the **dateType** field if the user uses a date range filter in a **sellerItemCommitments** or **buyerItemCommitments** query. */
export type ItemCommitmentsDateType =
  /** If this value is used in the **dateType** field of a query, only item commitments created within the specified date range are returned. */
  | 'CREATED'
  /** If this value is used in the **dateType** field of a query, only item commitments updated within the specified date range are returned. */
  | 'UPDATED';

/**
 * This input type includes the filters that can be used for an **itemCommitments** query. The **listingId** field can be used to retrieve item commitment(s) for a specific listing, or one or more of the boolean fields can be used to retrieve item commitments in certain states.
 *
 * **Note**: The default value for the **includeActive** boolean fields is `true`, but the default value for all other boolean fields is `false`.
 */
export type ItemCommitmentsFilterInput = {
  /**
   * Include this field and set to `true` to include abandoned item commitments in the output, or set to `false` (or omit field) to exclude abandoned item commitments.
   *
   * **Default**: false
   */
  includeAbandoned?: boolean;
  /**
   * Include this field and set to `true` (or omit field) to include active item commitments in the output, or set to `false` to exclude active item commitments.
   *
   * **Default**: true
   */
  includeActive?: boolean;
  /**
   * Include this field and set to `true` to include cancelled item commitments in the output, or set to `false` (or omit field) to exclude cancelled item commitments.
   *
   * **Default**: false
   */
  includeCancelled?: boolean;
  /**
   * Include this field and set to `true` to include completed item commitments in the output, or set to `false` (or omit field) to exclude completed item commitments.
   *
   * **Default**: false
   */
  includeCompleted?: boolean;
  /**
   * Include this field and set to `true` to include locked item commitments in the output, or set to `false` (or omit field) to exclude locked item commitments.
   *
   * **Default**: false
   */
  includeLocked?: boolean;
  /** Use this field to restrict results to item commitments that are associated with a specific eBay listing. */
  listingId?: string | number | null | undefined;
};

/** This type is used to provide one or more filters for the query, including a **listingId** filter, a date range filter, and filters based on states. Sort parameters are also available. */
export type ItemCommitmentsFirstFilterInput = {
  /** This object is used to set a date range filter. Only item commitments created or updated within this date range are returned. */
  dateRange: ItemCommitmentsDateRangeInput;
  /**
   * This object includes the filters that can be used for an **itemCommitments** query. The **listingId** field can be used to retrieve item commitment(s) for a specific listing, or one or more of the boolean fields can be used to retrieve item commitments in certain states.
   *
   * **Note**: The default value for the **includeActive** boolean field is `true`, but the default value for all other boolean fields is `false`.
   */
  filter?: ItemCommitmentsFilterInput;
  /** This object is used to control how item commitments are sorted in the query response. */
  sort: ItemCommitmentsSortInput;
};

/** This type is used in a **sellerItemCommitments** or **buyerItemCommitments** query to provide one or more filters and to control the amount of item commitments that are returned per page of results. */
export type ItemCommitmentsFirstPageInput = {
  /** This object is used to provide one or more filters for the query, including a **listingId** filter, a date range filter, and filters based on states. Sort parameters are also available. */
  filter: ItemCommitmentsFirstFilterInput;
  /**
   * This field is used to control the amount of item commitments that are returned per page of results. If this field is not used, up to 200 item commitments are returned per page.
   *
   * **Minimum value**: 1
   *
   * **Maximum value**: 200
   */
  maxPageSize: number;
};

/**
 * This input type is used when retrieving item commitments for an authenticated seller or buyer. The **itemCommitmentsFirstPage** object is used for an initial search of item commitments, and includes parameters to retrieve item commitments in specific states and/or from a specific listing, as well as a field to control the number of item commitments retrieved per page of results. The **itemCommitmentsPage** object is used for a subsequent search of item commitments, and allows the user to retrieve the next or previous page of results if the query produced multiple pages of results.
 *
 * **Note**: Either the **itemCommitmentsFirstPage** object or the **itemCommitmentsPage** object may be used, but not both.
 */
export type ItemCommitmentsInput = {
  /** This object is used for the initial query of item commitments, and includes parameters to retrieve item commitments in specific states and/or from a specific listing, as well as a field to control the number of item commitments retrieved per page of results. */
  itemCommitmentsFirstPage?: ItemCommitmentsFirstPageInput | null | undefined;
  /** This object is used for a subsequent search of item commitments, and allows the user to retrieve the next or previous page of results if the query produced multiple pages of results. */
  itemCommitmentsPage?: PageInfoInput | null | undefined;
};

/** This enumeration type contains the sort values that may be used when configuring sorting for a **sellerItemCommitments** or a **buyerItemCommitments** query. */
export type ItemCommitmentsSortField =
  /** If this value is used, item commitments are sorted according to creation date. */
  | 'CREATED_AT'
  /** If this value is used, item commitments are sorted according to the last time they were updated. */
  | 'UPDATED_AT';

/** This type is used to control how item commitments are sorted in the query response. */
export type ItemCommitmentsSortInput = {
  /**
   * The enumeration value here controls whether item commitments are sorted according to creation date or last update action. The supported values are:
   * - CREATED_AT
   * - UPDATED_AT
   *
   * **Default**: CREATED_AT
   */
  sortField: ItemCommitmentsSortField;
  /**
   * The enumeration value here controls whether item commitments are sorted in descending (most recent first) or ascending order. The supported values are:
   * - DESC
   * - ASC
   *
   * **Default**: DESC
   */
  sortOrder: SortOrder;
};

/** This type defines the terms for a partial-refund on a specific return line item in a keep-item offer. */
export type KeepItemPartialRefundTermInput = {
  /** The percentage of the item's price to refund (1–99). For example, if `20`, this means refund the seller to refund 20% of the item price if the buyer accepts and keeps the item. */
  itemPriceRefundPercentage: number;
  /** If `true`, the original outbound shipping charge for this item as part of the offer is waived; if `false`, it is not waived. */
  itemShippingPriceWaived?: boolean;
  /** The unique identifier of the return line item ID to which these terms apply. */
  returnLineItemId: string | number;
};

/** This enumeration type contains the list of eBay marketplaces in which listings may be created. */
export type ListingMarketplace =
  /** This enumeration value indicates the applicable marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This enumeration value indicates the applicable marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This enumeration value indicates the applicable marketplace is Dutch language version of eBay Belgium. Deprecated value. Do not use. */
  | 'EBAY_BE'
  /** This enumeration value indicates the applicable marketplace is French language version of eBay Belgium. */
  | 'EBAY_BEFR'
  /** This enumeration value indicates the applicable marketplace is Dutch language version of eBay Belgium. */
  | 'EBAY_BENL'
  /** This enumeration value indicates the applicable marketplace is English language version of eBay Canada. */
  | 'EBAY_CA'
  /** This enumeration value indicates the applicable marketplace is French language version of eBay Canada. */
  | 'EBAY_CAFR'
  /** This enumeration value indicates the applicable marketplace is eBay Switzerland. */
  | 'EBAY_CH'
  /** This enumeration value indicates the applicable marketplace is eBay Germany. */
  | 'EBAY_DE'
  /** This enumeration value indicates the applicable marketplace is eBay Spain. */
  | 'EBAY_ES'
  /** This enumeration value indicates the applicable marketplace is eBay France. */
  | 'EBAY_FR'
  /** This enumeration value indicates the applicable marketplace is eBay UK. */
  | 'EBAY_GB'
  /** This enumeration value indicates the applicable marketplace is eBay Hong Kong. */
  | 'EBAY_HK'
  /** This enumeration value indicates the applicable marketplace is eBay Ireland. */
  | 'EBAY_IE'
  /** This enumeration value indicates the applicable marketplace is eBay Italy. */
  | 'EBAY_IT'
  /** This enumeration value indicates the applicable marketplace is eBay US Motors. */
  | 'EBAY_MOTORS_US'
  /** This enumeration value indicates the applicable marketplace is eBay Malaysia. */
  | 'EBAY_MY'
  /** This enumeration value indicates the applicable marketplace is eBay Netherlands. */
  | 'EBAY_NL'
  /** This enumeration value indicates the applicable marketplace is eBay Philippines. */
  | 'EBAY_PH'
  /** This enumeration value indicates the applicable marketplace is eBay Poland. */
  | 'EBAY_PL'
  /** This enumeration value indicates the applicable marketplace is eBay Singapore. */
  | 'EBAY_SG'
  /** This enumeration value indicates the applicable marketplace is eBay US. */
  | 'EBAY_US';

/** This is the base input type for the **markItemCommitmentsPaid** mutation. This mutation allows a seller to mark up to 100 item commitments as paid. */
export type MarkItemCommitmentsPaidInput = {
  /**
   * This array is used to specify up to 100 item commitment IDs to be marked as paid. Each item commitment ID is delimited with a comma.
   *
   * **Maximum items**: 100
   */
  itemCommitmentIds: Array<string | number>;
};

/** This base request type for the **markOrdersPaid** mutation that manually marks that payment has been received for an order by an authorized user. */
export type MarkOrdersPaidInput = {
  /**
   * Unique ID of the orders which need to be marked as paid.
   * Caution: the operation cannot be undone.
   */
  orderIds: Array<string | number>;
};

/** This enumerated type indicates the listing marketplace associated with the order. */
export type Marketplace =
  /** This value indicates that the listing marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This value indicates that the listing marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This value indicates that the listing marketplace is the French language version of eBay Belgium marketplace. */
  | 'EBAY_BEFR'
  /** This value indicates that the listing marketplace is the Dutch language version of eBay Belgium marketplace. */
  | 'EBAY_BENL'
  /** This value indicates that the listing marketplace is the English language version of eBay Canada marketplace. */
  | 'EBAY_CA'
  /** This value indicates that the listing marketplace is the French language version of eBay Canada marketplace. */
  | 'EBAY_CAFR'
  /** This value indicates that the listing marketplace is eBay Switzerland. */
  | 'EBAY_CH'
  /** This value indicates that the listing marketplace is eBay Germany. */
  | 'EBAY_DE'
  /** This value indicates that the listing marketplace is eBay Spain. */
  | 'EBAY_ES'
  /** This value indicates that the listing marketplace is eBay France. */
  | 'EBAY_FR'
  /** This value indicates that the listing marketplace is eBay UK. */
  | 'EBAY_GB'
  /** This value indicates that the listing marketplace is eBay Hong Kong. */
  | 'EBAY_HK'
  /** This value indicates that the listing marketplace is eBay Ireland. */
  | 'EBAY_IE'
  /** This value indicates that the listing marketplace is eBay Italy. */
  | 'EBAY_IT'
  /** This value indicates that the listing marketplace is eBay Malaysia. */
  | 'EBAY_MY'
  /** This value indicates that the listing marketplace is eBay Netherlands. */
  | 'EBAY_NL'
  /** This value indicates that the listing marketplace is eBay Philippines. */
  | 'EBAY_PH'
  /** This value indicates that the listing marketplace is eBay Poland. */
  | 'EBAY_PL'
  /** This value indicates that the listing marketplace is eBay Singapore. */
  | 'EBAY_SG'
  /** This value indicates that the listing marketplace is eBay US. */
  | 'EBAY_US'
  /** This value indicates that the listing marketplace is eBay US Motors. */
  | 'EBAY_US_MOTORS';

/** This enumerated type defines how the return label was provided to the buyer. */
export type OfflineReturnLabelChannelInput =
  /** This value indicates the label was provided to the buyer through an offline channel (for example, email or printed separately). */
  | 'COMMUNICATED_TO_BUYER'
  /** This value indicates the return label was included in the box with the item. */
  | 'RETURN_LABEL_IN_THE_BOX';

/** This input type represents the filters that can be used when searching for order inquiries. */
export type OrderInquiryFilterInput = {
  /**
   * Filters the response to only include inquiries in a specified creation date range. This filter defaults to the last 30 days if it is not provided.
   *
   * **Note**: Only inquiries created within the last 18 months are supported.
   */
  createdBetween?: DateTimeRangeInput | null | undefined;
  /**
   * Filters the response to only include inquiries with a specific listing ID.
   *
   * **Note**: If an invalid or ineligible listing ID is provided, the search will return an empty result.
   */
  listingId?: string | number | null | undefined;
  /**
   * Filters the response to only include inquiries with a specific order ID.
   *
   * **Note**: If an invalid or ineligible order ID is provided (e.g., the order doesn't belong to the requester), the search will return an empty result.
   */
  orderId?: string | number | null | undefined;
  /**
   * Filters the response by preset filters to narrow down the order inquiries.
   *
   * **Default**: `AWAITING_SELLER_ACTION`, where immediate action is required by seller
   */
  presets?: OrderInquiryFilterPreset;
};

/** This enumerated type defines a set of preset filters useable to filter order inquiries. */
export type OrderInquiryFilterPreset =
  /** This enum value indicates that only inquiries that are awaiting eBay action will be returned. This includes inquiries that are referred to eBay and awaiting eBay decision and action. */
  | 'AWAITING_ACTION_FROM_EBAY'
  /** This enum value indicates that only inquiries that are awaiting seller action will be returned. This includes inquires that are awaiting a seller to provide shipment fulfillment detail to buyer or provide a refund. */
  | 'AWAITING_ACTION_FROM_SELLER'
  /** This enum value indicates that only inquiries that are closed will be returned. This includes inquires resolved with refund by a seller or by eBay and inquires closed by a buyer or by eBay. */
  | 'CLOSED';

/** This type defines the pagination input for an order inquiry response. */
export type OrderInquiryInitialPageInput = {
  /**
   * This object can be used to specify optional filters to further narrow down the results.
   *
   * **Default**: all open order inquiries created in the last 30 days
   */
  filter: OrderInquiryFilterInput;
  /**
   * This object can be used to specify sorting options for order inquiries.
   *
   * **Default**: Sort by `CREATED_AT` in ascending order
   */
  sort: OrderInquirySortInput;
};

/** This input type is used to retrieve an inquiry by its unique identifier. */
export type OrderInquiryInput = {
  /** The unique identifier of the inquiry. */
  inquiryId: string | number;
};

/** This enumerated type defines the fields that can be used to sort the list of order inquiries. */
export type OrderInquirySortField =
  /** This enum value indicates that the response will be sorted by the date and time when the order inquiry was created. */
  | 'CREATED_AT';

/** This input specifies how the list of order inquiries should be sorted in the response. */
export type OrderInquirySortInput = {
  /** This field specifies how the returned order inquiries are sorted (e.g., `CREATED_AT`). The sorting defaults to `CREATED_AT` if not specified. */
  sortField?: OrderInquirySortField;
  /** This field specifies the sort order of the response: `ASC` for ascending, `DESC` for descending. The sorting defaults to `ASC` if not specified. */
  sortOrder?: SortOrder;
};

/** The input type to search for order line items by IDs. */
export type OrderLineItemsByIdsInput = {
  /**
   * This array is used to specify a list of up to 100 unique identifiers of line items, and the orders associated with these line item IDs will be returned.
   *
   * **Note**: Each unique line item ID is delimited with a comma.
   */
  lineItemIds: Array<string | number>;
};

/** This input type specifies filtering and sorting criteria used to narrow down the set of order returns. Filters are combined using a logical **AND**, meaning an item must satisfy every filter you provided to be included. */
export type OrderReturnFilterInput = {
  /**
   * This field specifies the creation date range in which to retrieve order returns. If omitted or sent as null, the query returns using the default value.
   *
   * **Default**: Calculates and uses the last 30 days
   */
  dateRange?: DateTimeRangeInput | null | undefined;
  /**
   * This field specifies an enumerated value to retrieve order returns that match preset filters, such as `AWAITING_ACTION_FROM_SELLER`. If omitted, the query filters using the field's default value.
   *
   * **Default**: AWAITING_ACTION_FROM_SELLER (immediate action is required by seller)
   */
  presets?: OrderReturnFilterPreset;
};

/** This enumerated type provides preset filters to use when filtering OrderReturns. */
export type OrderReturnFilterPreset =
  /**
   * This value indicates that the OrderReturn is awaiting a buyer action. This indicates any of the following actions:
   * - awaiting initiation of return shipment
   * - awaiting response to a price reduction offer
   */
  | 'AWAITING_ACTION_FROM_BUYER'
  /** This value indicates that the OrderReturn is referred to eBay and awaiting eBay decision and action. */
  | 'AWAITING_ACTION_FROM_EBAY'
  /**
   * This value indicates that the OrderReturn is awaiting a seller action. This indicates any of the following actions:
   * - awaiting approval of OrderReturn
   * - awaiting to provide return fulfillment details to buyer
   * - awaiting providing a refund after return fulfillment is complete
   */
  | 'AWAITING_ACTION_FROM_SELLER'
  /**
   * This value indicates that the OrderReturn is closed. This indicates any of the following actions:
   * - Return Resolved with Return Shipment and Refund (or) with Refund only
   * - Return Cancelled by Buyer (or) by eBay
   * - Return Declined by Seller (or) by eBay
   */
  | 'CLOSED'
  /** This value indicates that the OrderReturn is open, but have no pending actions to the buyer or the seller. */
  | 'IN_PROGRESS';

/**
 * This input type provides filtering and sorting parameters for the first page of a return query.
 *
 * **Note**: The same filters and sort order are also used when returning subsequent pages using cursor-based pagination.
 */
export type OrderReturnInitialPageInput = {
  /**
   * This object specifies filtering options for order returns, including the action or status filters (such as `AWAITING_ACTION_FROM_SELLER` or `IN_PROGRESS`) and a date-range filter. If either field is omitted, the query filters using that field's default value.
   *
   * **Default**: Returns all open returns from the last 30 days that currently require immediate seller action
   */
  filter: OrderReturnFilterInput;
  /**
   * This object specifies sorting options for order returns including the field to sort by such as `REQUESTED_AT`, and the order of the items returned. Ascending sorts by end time from oldest to newest, while descending sorts by end time from newest to oldest.
   *
   * **Default**: Sort returned order line items by `REQUESTED_AT` in ascending order (`ASC`)
   */
  sort: OrderReturnSortInput;
};

/** This input type defines the payload for the **orderReturn** query which specifies the return ID to return information about a specific return. */
export type OrderReturnInput = {
  /** The unique identifier of a specific return. Use this ID to specify the information for a specific return. */
  returnId: string | number;
};

/** This enumerated type defines the sorting order for the returned orders. */
export type OrderReturnSortField =
  /** Sort by the date the return was requested. */
  | 'REQUESTED_AT';

/** This input type is used to define the field and sort direction used to order the returned line item results. */
export type OrderReturnSortInput = {
  /**
   * Specifies the field by which the order line item results are sorted.
   *
   * **Default**: Sorts by the date the return was requested
   */
  sortField?: OrderReturnSortField | null | undefined;
  /**
   * Specifies the sort direction of the order lines items returned in the result, either:
   * * `ASC` ascending (oldest to newest)
   * * `DESC` descending (newest to oldest)
   *
   * **Default**: `ASC`
   */
  sortOrder?: SortOrder | null | undefined;
};

/**
 * This input type defines the payload for the **ordersByIds** query, used to retrieve orders by their unique IDs. Supports requesting 1 to 100 orders per call.
 *
 * **Note**: Only non-null order IDs are accepted.
 */
export type OrdersByIdsInput = {
  /**
   * A list of one or more unique order IDs to retrieve. This field accepts up to 100 unique order IDs.
   *
   * **Note**: Each unique order ID in the array should be delimited by a comma.
   */
  orderIds: Array<string | number>;
};

/** This input type filters orders by a specific **dateType** within the specified date-time range. */
export type OrdersDateRangeInput = {
  /** The date-time range to apply to the selected **dateType** value. */
  dateTimeRange: DateTimeRangeInput;
  /** The type of date to filter, such as `CONFIRMED` or `UPDATED`. */
  dateType: OrdersDateType;
};

/** This enumerated type represents the type of order date being referenced. */
export type OrdersDateType =
  /** This value indicates the date and time when the order was confirmed. */
  | 'CONFIRMED'
  /** This value indicates the most recent date and time the order was updated. */
  | 'UPDATED';

/**
 * This input type defines filters to narrow the orders returned by a search. Two kinds of filters are available:
 * - State filters: Determines whether orders in a specific state are included (`true`) or excluded (`false`) from the results.
 * - Attribute filters: Determines whether orders are filtered by funding or fulfillment status
 */
export type OrdersFilterInput = {
  /**
   * Filters orders by fulfillment status:
   * - `true`: Include only fulfilled orders.
   * - `false`: Include only unfulfilled orders.
   * - `null`: Include both fulfilled and unfulfilled orders.
   */
  fulfilled?: boolean | null | undefined;
  /**
   * Filters orders by funding status:
   * - `true`: Include only funded orders.
   * - `false`: Include only unfunded orders.
   * - `null`: Include both funded and unfunded orders.
   */
  funded?: boolean | null | undefined;
  /**
   * Whether to include abandoned orders.
   *
   * **Default**: `false`.
   */
  includeAbandoned?: boolean;
  /**
   * Whether to include canceled orders.
   *
   * **Default**: `false`.
   */
  includeCancelled?: boolean;
  /**
   * Whether to include confirmed orders.
   *
   * **Default**: `true`.
   */
  includeConfirmed?: boolean;
  /**
   * Whether to include orders that have been placed but not yet confirmed.
   *
   * **Default**: `false`
   */
  includePlaced?: boolean;
  /** This filter restricts results to orders associated with a specific listing ID. When `null`, orders from all listings are included. Use this filter to fetch orders related to a single ID. */
  listingId?: string | number | null | undefined;
};

/** This input type provides filters for fetching the first page of orders, including the required date range (which includes the type of date) and sorting criteria, and also optional filters. */
export type OrdersFirstFilterInput = {
  /** The date range within to filter returned orders. */
  dateRange: OrdersDateRangeInput;
  /** Optional additional filters to refine the results. */
  filter?: OrdersFilterInput;
  /** This object specifies sorting options for preferences for the returned order list. */
  sort: OrdersSortInput;
};

/**
 * This input type provides filtering and sorting parameters for the first page of an orders query.
 *
 * **Note**: The same filters and sort order are also used when returning subsequent pages using cursor-based pagination.
 */
export type OrdersFirstPageInput = {
  /** Filters required to fetch the first page of orders. */
  filter: OrdersFirstFilterInput;
  /**
   * The number of orders to return in the first page.
   *
   * **Minimum value**: 1
   * **Maximum value**: 200
   */
  maxPageSize: number;
};

/** This type contains the input for order queries. Provide exactly one field, either `ordersFirstPage` or `ordersPage`, in each request. */
export type OrdersInput = {
  /** This field contains parameters for fetching the initial page of results. */
  ordersFirstPage?: OrdersFirstPageInput | null | undefined;
  /**
   * This field contains parameters for fetching subsequent pages using a cursor.
   *
   * **Note**: The **maxPageSize** field in **PageInfoInput** must be between 1 and 100, inclusive.
   */
  ordersPage?: PageInfoInput | null | undefined;
};

/** This enumerated type defines how orders can be sorted for pagination. */
export type OrdersSortField =
  /** This value sorts by the datetime when the order was confirmed. */
  | 'CONFIRMED_AT'
  /** This value sorts by the datetime when the order was last updated. */
  | 'UPDATED_AT';

/** This input type specifies how the list of orders should be sorted in the response. */
export type OrdersSortInput = {
  /** The field by which to sort the orders (e.g., CONFIRMED_AT). */
  sortField: OrdersSortField;
  /** The direction of sorting: ASC for ascending, DESC for descending. */
  sortOrder: SortOrder;
};

/** This input type is used to provide pagination parameters. These parameters control the number of results returned and navigate through paginated data. */
export type PageInfoInput = {
  /** The maximum number of items to return per page. Used to limit the size of result sets. */
  maxPageSize: number;
  /** The cursor string for pagination, used to fetch the next or previous page of results. */
  pageCursor?: string | null | undefined;
};

/** This type is used to add or modify one pickup logistics option that is provided by the seller. */
export type PickupLogisticsOptionInput = {
  /**
   * This object is used to specify the cost (if any) to pick up the order if the pickup option specified in the corresponding **displayName** field is used. If the pickup option is free to the buyer, This object must still be inclued with the value set to '0.0'.
   *
   * **Note**: The default currency of the eBay listing marketplace should be used.
   */
  cost: AmountInput;
  /**
   * The display name of the logistics option.
   *
   * **Maximum length**: 100 characters
   */
  displayName: string;
};

/** This enumerated type identifies which party performs the post-purchase action. */
export type PostPurchaseActorRole =
  /** This enum value indicates that the actor is the buyer who made the purchase. */
  | 'BUYER'
  /** This enum value indicates that the actor is eBay Customer Support, an eBay Partner involved in post-purchase flows, or an automated process which is triggering the post-purchase flow action. */
  | 'EBAY'
  /** This enum value indicates that the actor is the seller who sold the item. */
  | 'SELLER';

/** The input type for issuing a full refund on an inquiry. */
export type ProcessOrderInquiryRefundInput = {
  /** The unique identifier of the inquiry for which the refund is being issued. This must reference a valid and refundable inquiry. */
  inquiryId: string | number;
};

/** This input type defines the payload for the **processReturnRefund** mutation which is used to process refund for a return based on the refund policy for the return. If the returned item is used, altered, or damaged, eligible sellers may withhold an amount from the buyer's refund to cover loss in value. */
export type ProcessReturnRefundInput = {
  /** The unique identifier of the Return for which the refund is being issued. This must be a valid return request that the user has permission to access. */
  returnId: string | number;
  /** Use this field to specify the line-item level refund withholds for the return, including the withholding percentage and shipping cost. This field is optional. If not provided, the refund will be issued according to the return's refund policy. */
  returnLineItemRefundWithholdings?: Array<ReturnLineItemRefundWithholdInput> | null | undefined;
};

/** This input type defines the payload for the **proposeKeepItemWithPartialRefund** mutation. This type contains fields to offer a partial refund for the buyer to keep the item on an existing return, including the shipping disposition. */
export type ProposeKeepItemWithPartialRefundInput = {
  /** An array of one or more item-level partial-refund terms included in the offer. Each term applies to a specific return line item. */
  keepItemPartialRefundTerms: Array<KeepItemPartialRefundTermInput>;
  /** The unique identifier of the Return for which the keep-item-with-partial-refund offer is being proposed (target the return). This must be a valid return ID that the user has permission to access. */
  returnId: string | number;
};

/** This input type defines the payload for the **provideRmaNumber** mutation which is used to provide the return merchandise account number for the return. */
export type ProvideRmaNumberInput = {
  /** The unique identifier of the Return for which the return merchandise account number is being provided. This must be a valid return ID that the user has permission to access. */
  returnId: string | number;
  /**
   * The human-readable string containing return merchandise authorization (RMA) number that needs to be included in the return package slip.
   *
   * **Maximum length**: 100 characters
   */
  rmaNumber?: string | null | undefined;
  /** If `true`, the seller has waived the Return merchandise authorization (RMA) number requirement for this return (the return can be processed without providing an RMA number). This setting overrides the account-level RMA preference. */
  rmaRequirementWaived?: boolean;
};

/** The input type for providing information on an Item Not Received (INR) inquiry. This type is used to respond to an open information request with tracking-related details. Common causes include missing required fields, unsupported carrier codes, or invalid tracking number formats. */
export type ProvideShipmentInfoForItemNotReceivedInquiryInput = {
  /** The unique identifier of the inquiry for which information is being provided. This field must reference a valid inquiry accessible to the user. */
  inquiryId: string | number;
  /** This array returns order inquiry tracking information for which shipment information is being provided. */
  trackings: Array<InquiryShipmentTrackingInput>;
};

/** This type is used when the **dateRange** filter is used in a **purchaseQuotes** query. A starting and ending time sets the date range, and all purchase quotes either created or updated within this time range are retrieved. */
export type PurchaseQuoteDateRangeInput = {
  /** This object is used to set the time range. All purchase quotes either created or updated within this time range are retrieved. */
  dateTimeRange?: DateTimeRangeInput | null | undefined;
  /**
   * The enumeration value here controls whether retrieved purchase quotes are purchase quotes that were created within this date range or updated within this date range. The supported values are:
   * - CREATED
   * - UPDATED
   */
  dateType: PurchaseQuoteDateType;
};

/** This enumeration type list the values that can be used in the **dateType** field if the user uses a date range filter in a **sellerPurchaseQuotes** or **buyerPurchaseQuotes** query. */
export type PurchaseQuoteDateType =
  /** If this value is used in the **dateType** field of a query, only purchase quotes created within the specified date range are returned. */
  | 'CREATED'
  /** If this value is used in the **dateType** field of a query, only purchase quotes updated within the specified date range are returned. */
  | 'UPDATED';

/**
 * This input type includes the filters that can be used for a **purchaseQuotes** query. The **listingId** field can be used to retrieve purchase quote(s) for a specific listing, or one or more of the boolean fields can be used to retrieve purchase quotes in certain states.
 *
 * **Note**: The default value for the **includeActive** boolean field is 'true', but the default value for all other boolean fields is 'false'.
 */
export type PurchaseQuoteFilterInput = {
  /**
   * Include this field and set to 'true' (or omit field) to include active purchase quotes in the output, or set to 'false' to exclude active purchase quotes.
   *
   * **Default**: true
   */
  includeActive?: boolean;
  /**
   * Include this field and set to 'true' to include cancelled purchase quotes in the output, or set to 'false' (or omit field) to exclude cancelled purchase quotes.
   *
   * **Default**: false
   */
  includeCancelled?: boolean;
  /**
   * Include this field and set to 'true' to include completed purchase quotes in the output, or set to 'false' (or omit field) to exclude completed purchase quotes.
   *
   * **Default**: false
   */
  includeCompleted?: boolean;
  /**
   * Include this field and set to 'true' to include invalid purchase quotes in the output, or set to 'false' (or omit field) to exclude invalid purchase quotes.
   *
   * **Default**: false
   */
  includeInvalid?: boolean;
  /**
   * Include this field and set to 'true' to include locked purchase quotes in the output, or set to 'false' (or omit field) to exclude locked purchase quotes.
   *
   * **Default**: false
   */
  includeLocked?: boolean;
  /**
   * Include this field and set to 'true' to include purchase quotes that have been requested by the buyer in the output, or set to 'false' (or omit field) to exclude purchase quotes that have been requested by the buyer.
   *
   * **Default**: false
   */
  includeRequested?: boolean;
  /** Use this field to restrict results to purchase quotes that are associated with a specific eBay listing. */
  listingId?: string | number | null | undefined;
};

/** This type is used to provide one or more filters for the query, including a **listingId** filter, a date range filter, and filters based on states. Sort parameters are also available. */
export type PurchaseQuoteFirstFilterInput = {
  /** This object is used to set a date range filter. Only purchase quotes created or updated within this date range are returned. */
  dateRange: PurchaseQuoteDateRangeInput;
  /**
   * This object includes the filters that can be used for a **purchaseQuotes** query. The **listingId** field can be used to retrieve purchase quote(s) involving a specific listing, or one or more of the boolean fields can be used to retrieve purchase quotes in certain states.
   *
   * **Note**: The default value for the **includeActive** boolean field is 'true', but the default value for all other boolean fields is 'false'.
   */
  filter?: PurchaseQuoteFilterInput;
  /** This object is used to control how purchase quotes are sorted in the query response. */
  sort: PurchaseQuoteSortInput;
};

/** This input type is used to represent a single item commitment in a purchase quote. */
export type PurchaseQuoteItemInput = {
  /** The unique identifier of an item commitment. Each purchase quote must contain two or more item commitments that share the same buyer and seller. */
  itemCommitmentId: string | number;
};

/** This input type is used to identify one or more purchase quote line items to retrieve in a **purchaseQuoteLineItemsByIds** query. */
export type PurchaseQuoteLineItemsByIdsInput = {
  /** This array is used to provide from 1 up to 100 purchase quote line item identifiers when using a *purchaseQuoteLineItemsByIds** query. A comma is used as a delimiter for each purchase quote line item identifier. */
  purchaseQuoteLineItemId: Array<string | number>;
};

/**
 * This type is used to add or modify available shipping or pickup logistics options provided by the seller.
 *
 * **Note**: Only one of the containers in this type can be used per request. If they are both used, an error will occur.
 */
export type PurchaseQuoteLogisticsOptionInput = {
  /**
   * This array is used to update the pickup options and costs that are available to the buyer for order pickup. All available pickup options and costs must be supplied in this array and not just new pickup options or existing pickup options where the cost is being modified.
   *
   * **Note**: If this array is being used, the **shipping** array cannot be used or an error will occur.
   */
  pickup?: Array<PickupLogisticsOptionInput> | null | undefined;
  /**
   * This array is used to update the shipping service options and costs that are available to the buyer for order shipment. All available shipping service options and costs must be supplied in this array and not just new shipping service options or existing shipping service options where the cost is being modified.
   *
   * **Note**: If this array is being used, the **pickup** array cannot be used or an error will occur.
   */
  shipping?: Array<ShippingLogisticsOptionInput> | null | undefined;
};

/** This enumeration type contains the sort values that may be used when configuring sorting for a **sellerPurchaseQuotes** or a **buyerPurchaseQuotes** query. */
export type PurchaseQuoteSortField =
  /** If this value is used, purchase quotes are sorted according to creation date. */
  | 'CREATED_AT'
  /** If this value is used, purchase quotes are sorted according to the last time they were updated. */
  | 'UPDATED_AT';

/** This type is used to control how purchase quotes are sorted in the query response. */
export type PurchaseQuoteSortInput = {
  /**
   * The enumeration value here controls whether purchase quotes are sorted according to creation date or last update action. The supported values are:
   * - CREATED_AT
   * - UPDATED_AT
   *
   * **Default**: CREATED_AT
   */
  sortField: PurchaseQuoteSortField;
  /**
   * The enumeration value here controls whether purchase quotes are sorted in descending (most recent first) or ascending order. The supported values are:
   * - DESC
   * - ASC
   *
   * **Default**: DESC
   */
  sortOrder: SortOrder;
};

/** This type is used to add or modify handling charges and/or a shipping discount for a purchase quote. */
export type PurchaseQuoteTotalsInput = {
  /**
   * This object is used if the seller is adding or modifying additional charges for handling/processing fees for the purchase quote. The amount entered will increase the total cost for the purchase quote by this amount.
   *
   * **Note**: The default currency of the eBay listing marketplace should be used.
   */
  additionalCharge?: AmountInput | null | undefined;
  /**
   * This object is used if the seller agrees to offer a new shipping discount to the buyer for the purchase quote or to adjust an existing shipping discount for the purchase quote. The amount entered will reduce the cumulative shipping cost for all item commitments in the purchase quote by this amount.
   *
   * **Note**: Any shipping discount applied at the purchase quote level will override any shipping discounts applied at the item commitment level.
   *
   * **Note**: This shipping discount must be equal to or less than the the cost for the cheapest available shipping option.
   *
   * **Note**: The default currency of the eBay listing marketplace should be used.
   */
  shippingDiscount?: AmountInput | null | undefined;
};

/** This input type is used to identify one or more purchase quotes to retrieve in a **purchaseQuoteByIds** query. */
export type PurchaseQuotesByIdsInput = {
  /** This array is used to provide from 1 up to 100 purchase quote identifiers when using a *purchaseQuoteByIds** query. A comma is used as a delimiter for each purchase quote identifier. */
  purchaseQuoteIds: Array<string | number>;
};

/** This type is used in a **sellerPurchaseQuotes** or **buyerPurchaseQuotes** query to provide one or more filters and to control the amount of purchase quotes that are returned per page of results. */
export type PurchaseQuotesFirstPageInput = {
  /** This object is used to provide one or more filters for the query, including a **listingId** filter, a date range filter, and filters based on states. Sort parameters are also available. */
  filter: PurchaseQuoteFirstFilterInput;
  /**
   * This field is used to control the amount of purchase quotes that are returned per page of results. If this field is not used, up to 200 purchase quotes are returned per page.
   *
   * **Minimum value**: 1
   * **Maximum value**: 200
   */
  maxPageSize: number;
};

/**
 * This input type is used when retrieving purchase quotes for an authenticated seller or buyer. The **purchaseQuotesFirstPage** container is used for an initial search of purchase quotes, and includes parameters to retrieve purchase quotes in specific states and/or from a specific listing, as well as a field to control the number of purchase quotes retrieved per page of results. The **purchaseQuotesPage** container is used for a subsequent search of purchase quotes, and allows the user to retrieve the next or previous page of results if the query produced multiple pages of results.
 *
 * **Note**: Either the **purchaseQuotesFirstPage** container or the **purchaseQuotesPage** container may be used, but not both.
 */
export type PurchaseQuotesInput = {
  /** This object is used for the initial query of purchase quotes, and includes parameters to retrieve purchase quotes in specific states and/or from a specific listing, as well as a field to control the number of purchase quotes retrieved per page of results. */
  purchaseQuotesFirstPage?: PurchaseQuotesFirstPageInput | null | undefined;
  /** This object is used for a subsequent search of purchase quotes, and allows the user to retrieve the next or previous page of results if the query produced multiple pages of results. */
  purchaseQuotesPage?: PageInfoInput | null | undefined;
};

/** This input type defines the payload for the **recordReturnLabelSentOffline** mutation used to record the return label as sent for the return. Sellers or eBay partners use this mutation to indicate that they have sent the return label to the buyer. */
export type RecordReturnLabelSentOfflineInput = {
  /** returnLabelProvisionOfflineChannel is used to provide the channel through which the return label was provided to the buyer. */
  offlineReturnLabelChannel: OfflineReturnLabelChannelInput;
  /** The unique identifier of the return request for which the return label is being marked as sent. This must be a valid return ID that the user has permission to access. */
  returnId: string | number;
  /** This field is used to provide carrier and tracking information for the return shipment label that has been sent. This is optional and if not provided indicates that the return label has been sent for untracked shipping carriers. */
  trackings?: Array<ReturnLabelTrackingInput> | null | undefined;
};

/** This input type defines the payload for the **recordReturnReceived** mutation which manually marks a return as received. It enables sellers and eBay partners to confirm receipt of the returned item from the buyer, typically for non-trackable returns. */
export type RecordReturnReceivedInput = {
  /** The unique identifier of the Return which is being marked as received. */
  returnId: string | number;
};

/** This input is used by buyer to request a purchase quote when using the **requestPurchaseQuote** mutation. */
export type RequestPurchaseQuoteInput = {
  /** This array is used to provide two or more item commitment identifiers that will become a part of the requested purchase quote. A comma is used as a delimiter for each item commitment identifier. */
  lineItems: Array<PurchaseQuoteItemInput>;
  /**
   * This field allows the buyer to provide a custom message to the seller regarding the purchase quote being requested.
   *
   * **Maximum length**: 512 characters
   */
  messageToSeller?: string | null | undefined;
  /** This object is used to provide an alternative shipping address to use if the buyer wishes that the items be sent to this address instead of the buyer's shipping address on file with eBay. */
  shippingAddress?: AddressInput | null | undefined;
};

/**
 * This input type defines the leaf categories applicable to an automation return rule template.
 * - specify categories by their ID
 * - duplicate category IDs are not allowed
 */
export type ReturnItemCategoryConditionInput = {
  /**
   * A list of leaf category IDs to which the rule applies. Constraints:
   * - they must be eBay leaf category IDs
   * - a maximum of 20 category IDs can be specified
   * - IDs must be unique
   */
  categoryIds: Array<string | number>;
};

/**
 * This input type defines the item location countries applicable for an automation return rule template:
 * - specify countries using their codes.
 * - duplicate country codes are not allowed.
 */
export type ReturnItemLocationCountryConditionInput = {
  /** The list of countries in which the seller will apply a return rule based on item condition. */
  itemLocationCountries: Array<CountryAlpha2Code>;
};

/** This type is used to provide the carrier and tracking information for the return shipment label that has been sent. */
export type ReturnLabelTrackingInput = {
  /** The date when the return shipment label was sent to the buyer. If this optional field is not provided, the current date will be used as the label sent date. */
  labelSentAt?: string | null | undefined;
  /** The standardized carrier details (for example, UPS, USPS, FEDEX) for the return shipment. It is not nullable, but the entire object may be omitted if tracking info is unavailable. */
  shippingCarrier: ReturnShippingCarrierInput;
  /** The tracking number for the return shipment. */
  trackingNumber: string;
};

/** This input type specifies the line-item level refund withholds for the return. */
export type ReturnLineItemRefundWithholdInput = {
  /** The identifier of the return line item for which the refund withholds are being applied. */
  returnLineItemId: string | number;
  /** The percentage (1–99) to withhold from the refundable item price. The maximum allowed percentage is determined by the applicable return refund policy. */
  withholdPercentageOnItemPrice?: number;
  /** The reason withholding was applied to the refund amount for the return line item. This is to provide context on why the refund amount is being withheld. */
  withholdReturnRefundReason: Array<WithholdReturnRefundReasonInput>;
  /** If `true`, the shipping cost is withheld from the refund for this line item. Withholding of shipping cost is subject to the return refund policy and may not be permitted if the policy requires shipping costs to be refunded. */
  withholdShippingCostFromRefund?: boolean;
};

/** This input type defines a group containing multiple listings to which the return automation rule applies. */
export type ReturnListingGroupConditionInput = {
  /**
   * This field specifies the unique identifier of the listing group used by this condition in an automation return rule template.
   *
   * **Note**: Only one listing group can be specified per condition.
   */
  returnRuleListingGroupId: string | number;
};

/** An enumerated type that indicates whether the seller's Return Merchandise Authorization (RMA) number requirement is enabled or disabled. */
export type ReturnPreferenceStatus =
  /** This enum value indicates the seller's RMA requirement is inactive (returns do not require an RMA). */
  | 'DISABLED'
  /** This enum value indicates the seller's RMA requirement is active (returns require an RMA). */
  | 'ENABLED';

/** This input type defines the return reasons applicable to an automation return rule template. */
export type ReturnReasonConditionInput = {
  /** A list of one or more return reasons configured for an automation return rule template. */
  returnReasons: Array<ReturnReasonInput>;
};

/** This enumerated type provides values for the reason of a return. Available values can change based on the return request and category of the item. In countries where the Return reason is not mandatory to provide, it returns as `UNDISCLOSED`. */
export type ReturnReasonInput =
  /** This enum value indicates that the item is being returned because the item arrived later than expected. */
  | 'ARRIVED_LATE'
  /** This enum value indicates that the item is being returned because it is counterfeit. */
  | 'COUNTERFEIT'
  /** This enum value indicates that the item is being returned because it was damaged when received. */
  | 'DAMAGED_ITEM_RECEIVED'
  /** This enum value indicates that the item is being returned because it is defective. */
  | 'DEFECTIVE'
  /** This enum value indicates that the buyer is returning the item due to personal preference (they did not like the item). */
  | 'DID_NOT_LIKE_ITEM'
  /** This enum value indicates that the item is being returned because it did not fit the vehicle. */
  | 'FIT_COMPATIBILITY_ISSUE'
  /** This enum value indicates that the item is being returned because the buyer found a better price. */
  | 'FOUND_BETTER_PRICE'
  /** This enum value indicates that the item is being returned because one or more parts of the item were missing. */
  | 'MISSING_PARTS'
  /** This enum value indicates that the item is being returned because it was not as described. */
  | 'NOT_AS_DESCRIBED'
  /** This enum value indicates that the item is being returned as the item is no longer needed. */
  | 'NO_LONGER_NEED_ITEM'
  /** This enum value indicates that the item is being returned because the buyer purchased it accidentally. */
  | 'ORDERED_ACCIDENTALLY'
  /** This enum value indicates that the item is being returned because the buyer purchased the wrong size. */
  | 'ORDERED_WRONG_SIZE'
  /** This enum value indicates that the customer did not disclose the reason for the return. */
  | 'UNDISCLOSED'
  /** This enum value indicates that the item is being returned because the buyer is exercising their right of withdrawal. */
  | 'WITHDRAW_FROM_PURCHASE_CONTRACT'
  /** This enum value indicates that the item is being returned as the wrong item was received instead of the one that was purchased. */
  | 'WRONG_ITEM_RECEIVED';

/**
 * This input type defines the refund range applicable for an automation return rule template:
 * - if a minimum and maximum are both provided, minimum must be less than or equal to maximum
 * - if only maximum is provided, the range is `0` to maximum
 * - negative values will not be accepted
 * - values are set in currency of listing marketplace
 */
export type ReturnRefundRangeConditionInput = {
  /** The maximum refund amount in currency of listing marketplace. */
  maxAmountInListingCurrency: string;
  /**
   * The minimum refund amount in currency of listing marketplace. The currency for minimum and maximum must be the same.
   *
   * **Note**: A value of `0.0` indicates no minimum.
   *
   * **Default**: `0.0`
   */
  minAmountInListingCurrency?: string | null | undefined;
};

/** This enumerated type provides values that determines how a return request is automatically handled by the system. The values are fixed, non-localized codes that can be safely used in automation logic, integrations, and API responses. */
export type ReturnResponseStrategyInput =
  /** This enum value automatically refunds the buyer without requiring the item to be shipped back to the seller. This is typically used when the item value is low, return shipping is impractical, or the seller opts to provide a goodwill refund. */
  | 'APPROVE_KEEP_THE_ITEM'
  /** This enum value automatically approves the buyer's return request and requires the item to be shipped back to the seller before a refund is issued. This outcome accelerates the approval flow while still enforcing return-shipment requirements. */
  | 'APPROVE_RETURN_THE_ITEM';

/** This input type specifies one return rule condition. */
export type ReturnRuleConditionInput = {
  /**
   * This object defines return category conditions.
   *
   * **Note**: Multiple categories can be included in a single condition.
   */
  categoryCondition?: ReturnItemCategoryConditionInput | null | undefined;
  /** This object is used to configure the countries that the return rule applies to. */
  itemLocationCountriesCondition?: ReturnItemLocationCountryConditionInput | null | undefined;
  /**
   * The return rule listing group that the return rule applies to.
   *
   * **Note**: Only one listing group can be specified per condition.
   */
  listingGroupCondition?: ReturnListingGroupConditionInput | null | undefined;
  /** The return refund amount range applicable to the rule condition is applied in this object. */
  refundRangeCondition?: ReturnRefundRangeConditionInput | null | undefined;
  /**
   * This object defines the return reason conditions.
   *
   * **Note**: Multiple reasons can be included in a single condition.
   */
  returnReasonCondition?: ReturnReasonConditionInput | null | undefined;
  /** This object defines the countries where returns will be accepted from if the return request matches the return rule. */
  returnShipmentOriginCountriesCondition?: ReturnShipmentOriginCountryConditionInput | null | undefined;
};

/** This input type defines the business condition to be evaluated for an automation return rule. Presently, conditions are combined using a logical **AND**, meaning an item must satisfy every conditions you provided to be included. */
export type ReturnRuleConditionSetInput = {
  /** This enumerated value provides the logical operator to combine the conditions. */
  operator: ReturnRuleLogicalOperator;
  /** The conditions to be evaluated. */
  ruleConditions: Array<ReturnRuleConditionInput>;
};

/** This enumerated type specifies how to combine multiple child conditions into a single result. */
export type ReturnRuleLogicalOperator =
  /** This enum value indicates that conditions will combined using a logical **AND**. All child conditions must be true. */
  | 'AND';

/** This type is used to provide the return shipment label information when a label has not been automatically selected by eBay. */
export type ReturnShipmentLabelInput = {
  /** The unique identifier for the uploaded return shipment label. */
  documentId: string;
  /** The standardized carrier details (for example, UPS, USPS, FEDEX) for the return shipment. It is not nullable, but the entire object may be omitted if tracking information is unavailable. */
  shippingCarrier: ReturnShippingCarrierInput;
  /** The carrier-assigned tracking ID for the return shipment. This optional field is present only when the shipment uses a tracked shipping carrier. */
  trackingNumber?: string | null | undefined;
};

/** The type of an automation return rule template for return from countries which are applicable for the rule. */
export type ReturnShipmentOriginCountryConditionInput = {
  /** The country code in ISO format. Example `US` for United States. */
  returnShipmentOriginCountries: Array<CountryAlpha2Code>;
};

/** This input type specifies the shipping carrier for return fulfillment, including the eBay-standard carrier code and, when applicable, the name of an unsupported carrier. */
export type ReturnShippingCarrierInput = {
  /**
   * The eBay-standard carrier code for the shipping carrier which must match one of the supported eBay carrier codes for the marketplace. Use the special value `UNSUPPORTED` if the carrier is not supported or recognized by eBay for the marketplace. For unsupported carriers, provide the carrier name in the **unsupportedCarrierName** field.
   *
   * **Note**: Use the **Metadata API** <a href=\"https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingCarriers\" target=\"_blank\">getShippingCarriers</a> method to retrieve **shippingCarrier** codes for an eBay marketplace.
   */
  carrierCode: string;
  /** The carrier name as provided by the user when the carrier is not recognized by eBay Marketplace. This optional field is only applicable when `carrierCode` is set to `UNSUPPORTED`. */
  unsupportedCarrierName?: string | null | undefined;
};

/** This input type selects the return address routing strategy. */
export type ReturnToAddressRouteInput = {
  /**
   * These address IDs can be retrieved from **eligibleReturnAddresses** field in **SellerReturnPreferences.returnResponseRules**.
   *
   * **Note**: This field is required when address routing strategy is `RETURN_TO_SPECIFIC_ADDRESS`.
   */
  addressId?: string | null | undefined;
  /** The address routing option for returns. */
  returnToAddressRoutingStrategy: ReturnToAddressRoutingStrategyInput;
};

/** This enumerated type holds different strategies for selecting return address. Only one strategy is applicable for a given rule. */
export type ReturnToAddressRoutingStrategyInput =
  /** This value indicates to route returns to the seller's address which is closest to buyer. */
  | 'RETURN_TO_ADDRESS_CLOSEST_TO_BUYER'
  /** This value indicates to route returns to the seller's address from where item was shipped to buyer. */
  | 'RETURN_TO_ORIGINAL_SHIP_FROM_ADDRESS'
  /** This value indicates to route returns to the seller's specific address. Specific address ID needs to be provided. Addresses can be managed in address book. */
  | 'RETURN_TO_SPECIFIC_ADDRESS';

/** This input type configures the seller's Return Merchandise Authorization (RMA) Preference. */
export type RmaPreferenceInput = {
  /** The status of the RMA preference for returns. */
  preferenceStatus: ReturnPreferenceStatus;
};

/** This input type defines the payload for the **sellerContractCancellations** query, which searches for contract cancellations. */
export type SellerContractCancellationsInput = {
  /**
   * Use This object to provide the filter and sorting parameters for retrieving the first page of results. Call using this field first to obtain a cursor before making any pagination requests.
   *
   * **Note**: Do not use both this field and `cursor` in a single request.
   */
  initialPage?: ContractCancellationInitialPageInput | null | undefined;
  /**
   * Use This object to provide the maximum page size and the cursor parameters for fetching additional (subsequent) pages of results. Use after returning the first page at least once.
   *
   * The filter and sorting parameters use the same filters and sorting as the initial request (**OrderReturnInitialPageInput** parameters in a previous **initialPage** request). This object requires the opaque `cursor` returned in **Pagination.nextCursor** or **Pagination.previousCursor**.
   *
   * **Note**: Do not use both this field and the `initialPage` field in a single request. Call using **initialPage** before calling using **cursor**.
   */
  pageInfo?: PageInfoInput | null | undefined;
};

/**
 * This input used to search for order inquiries based on specific criteria.
 * - Do not provide both **initialPage** and **pageInfo**; they are mutually exclusive.
 * - If **maxPageSize** is < `1` or > `100`, the server defaults to `20` (no error).
 * - If **pageCursor** is malformed or expired, an empty result is returned.
 * - When using **pageInfo**, filters and sorting must match the initial request, or the server will return an empty result.
 */
export type SellerOrderInquiriesInput = {
  /**
   * The parameters for the **first page** of a query request.
   *
   * **Note**: This object cannot be used together with **cursor**.
   */
  initialPage?: OrderInquiryInitialPageInput | null | undefined;
  /**
   * The parameters for fetching a **subsequent page** of results. This object requires the opaque **cursor** (returned in **Pagination.nextCursor** or `Pagination.previousCursor**). This object must use the same filters and sorting as the initial request.
   *
   * **Note**: This object cannot be used together with **initialPage**.
   */
  pageInfo?: PageInfoInput | null | undefined;
};

/** This input type defines the payload for the **sellerOrderReturns** query. This type supports an initial, filtered query and cursor-based pagination for subsequent pages. Use either **initialPage** or **pagination** in a single request, but not both. */
export type SellerOrderReturnsInput = {
  /**
   * Use this object to provide the filter and sorting parameters for retrieving the first page of results. Call using this field first to obtain a cursor before making any pagination requests.
   *
   * **Note**: Do not use both this field and `cursor` in a single request.
   */
  initialPage?: OrderReturnInitialPageInput | null | undefined;
  /**
   * Use this object to provide the maximum page size and the cursor parameters for fetching additional (subsequent) pages of results. Use after returning the first page at least once.
   *
   * The filter and sorting parameters use the same filters and sorting as the initial request (**OrderReturnInitialPageInput** parameters in a previous **initialPage** request). This object requires the opaque `cursor` returned in **Pagination.nextCursor** or **Pagination.previousCursor**.
   *
   * **Note**: Do not use both this field and the `initialPage` field in a single request. Call using **initialPage** before calling using **cursor**.
   */
  pagination?: PageInfoInput | null | undefined;
};

/** This input type defines the payload for the **sellerReturnPreference** query, which indicates the marketplaces for a seller's return preferences operations (retrieve or publish). */
export type SellerReturnPreferenceInput = {
  /**
   * This enumerated value indicates the Marketplace. If omitted, the default value is used.
   *
   * **Default**: `EBAY_US`
   */
  listingMarketplace?: ListingMarketplace;
};

/** This input type is used for sending a message in a inquiry conversation. This type can be used to add communication between buyer and seller regarding a inquiry. */
export type SendOrderInquiryMessageInput = {
  /**
   * The unique identifier of the inquiry for which to send the message.
   *
   * **Note**: This must be a valid inquiry that the user has access to.
   */
  inquiryId: string | number;
  /**
   * The text content of the message to send.
   *
   * **Maximum length**: 500 characters
   */
  message: string;
};

/** This input type defines the payload for the **sendReturnMessage** mutation provides fields for responding to an existing message in a conversation, which provides communication between buyer and seller regarding a return. */
export type SendReturnMessageInput = {
  /**
   * The reply text to include. The message is stored as provided and not localized.
   *
   * **Maximum length**: 500 characters
   */
  message: string;
  /** The unique identifier of the return request for which to send a message. This must be a valid return ID that the user has permission to access. */
  returnId: string | number;
};

/** This type is used to add or modify one shipping logistics option that is provided by the seller. */
export type ShippingLogisticsOptionInput = {
  /**
   * This object is used to specify the shipping cost to ship the order if the shipping service option specified in the corresponding **shippingServiceCode** field is used. To offer a shipping service option as free to the buyer, the value of this field is set to '0.0'.
   *
   * **Note**: The default currency of the eBay listing marketplace should be used.
   */
  cost: AmountInput;
  /**
   * The enumeration value associated with the shipping service. In listing and Business Policy APIs, the enumeration values of shipping services are specified to set the shipping services that are available to ship the item.
   *
   * **Example**: UK_RoyalMailSecondClassStandard
   */
  shippingServiceCode: string | number;
};

/** This enumerated type provides values for the sort order used in pagination. */
export type SortOrder =
  /** This enum value is used to sort results of a query response in sscending order. */
  | 'ASC'
  /** This enum value is used to sort results of a query response in descending order. */
  | 'DESC';

/** The input type for submitting a referral (review request) on an order inquiry. Select a reason from **OrderInquiryReferralAction.referralReasons** and provide its machine-readable **code** as **referralReasonCode** (see **PostPurchaseCaseReferralReason.code**). The provided **referralReasonCode** must match a valid **OrderInquiryReferralReason.code**. */
export type SubmitOrderInquiryReferralInput = {
  /** The unique identifier of the inquiry for which the referral is being submitted. This must reference a valid inquiry that is eligible for referral. */
  inquiryId: string | number;
  /** The machine-readable reason code from a selected **OrderInquiryReferralReason** (see **PostPurchaseCaseReferralReason.code**). */
  referralReasonCode: string;
};

/** This input type defines the payload for the **submitReturnReferral** mutation. This type provides the input for submitting a referral (review request) on an order return. Select a reason from `ReturnReferralAction.referralReasons` and provide its machine-readable `code` as `referralReasonCode` (see `PostPurchaseCaseReferralReason.code`). */
export type SubmitReturnReferralInput = {
  /** The machine-readable reason code from a selected `OrderReturnReferralReason` (see **PostPurchaseCaseReferralReason.code**). For example, `REFER_RETURN_TO_EBAY`. */
  referralReasonCode: string;
  /** The unique identifier of the return for which the referral is being submitted. This required field must reference a valid, return eligible, return ID that the user has permission to access. */
  returnId: string | number;
};

/** This enuerated type contains the action values that can be used in an **bulkUpdateItemCommitmentTags** or **bulkUpdateOrderTags** mutation. */
export type TagUpdateAction =
  /** This enum value is used if the authenticated user wishes to add one or more tags to the existing tag list. */
  | 'ADD'
  /** This enum value is used if the authenticated user wishes to delete one or more tags from the existing tag list. */
  | 'DELETE';

/** This type is used to add or delete an item commitment tag for the corresponding item commitment. */
export type UpdateItemCommitmentTagInput = {
  /**
   * The enumeration value here controls whether the provided item commitment tags in the **tags** array are tags to add or delete. The supported values are:
   * - `ADD`
   * - `DELETE`
   */
  action: TagUpdateAction;
  /** The unique identifier of the item commitment for which one or more tags will be added or deleted. */
  itemCommitment: string | number;
  /**
   * This array is used to specify the tag to either add or delete for the corresponding item commitment.
   *
   * **Note**: One tag value per item commitment. Supported values are `acknowledged` and `unacknowledged`.
   */
  tags: Array<string>;
};

/** This is the base input type for the bulkUpdateOrderTags mutation, and is used to add or delete order tags for up to 100 orders per operation. */
export type UpdateOrderTagInput = {
  /**
   * This enumerated value specifies the operation to perform on the specified tags.
   *
   * **Note**: Currently, `ADD` and `DELETE` are supported.
   */
  action: TagUpdateAction;
  /** The unique identifier of the order that will have the specified tag added or deleted. */
  orderId: string | number;
  /**
   * This array is used to specify the order tag to add or delete for the corresponding order.
   * The only two supported values are acknowledged and unacknowledged, and only one of these values may be used per order.
   */
  tags: Array<string>;
};

/** This input is used to update an existing purchase quote when using the **bulkUpdatePurchaseQuotes** mutation. */
export type UpdatePurchaseQuoteInput = {
  /**
   * This boolean field is used to control whether or not the seller should receive an email copy of the updated purchase quote sent to the buyer. If this field is included and set to 'true', the seller will receive a copy of the updated purchase quote in their eBay Inbox.
   *
   * **Default value**: false
   */
  emailCopyToSeller?: boolean | null | undefined;
  /**
   * This array is used to update the list of item commitments that are a part of the purchase quote. A comma is used as a delimiter for each item commitment identifier.
   *
   * **Note**: All item commitment IDs that are a part of the purchase quote must be included here. Omitted item commitments will be removed from the purchase quote.
   */
  lineItems?: Array<PurchaseQuoteItemInput> | null | undefined;
  /** This object is used to add or modify available shipping and/or pickup logistics options provided by the seller. */
  logisticsOptions?: PurchaseQuoteLogisticsOptionInput | null | undefined;
  /**
   * This field allows the seller to provide a custom message to the buyer regarding the update(s) that were made to purchase quote.
   *
   * **Maximum length**: 512 characters
   */
  messageToBuyer?: string | null | undefined;
  /** This required field is used to provide the identifier of the purchase quote to update. */
  purchaseQuoteId: string | number;
  /** This object is used to add or modify handling charges and/or a shipping discount for a purchase quote. */
  total?: PurchaseQuoteTotalsInput | null | undefined;
};

/**
 * This is the base request type for the **updateSellerReturnResponseRuleCondition** mutation used to create or update a single automation return rule.
 *
 * **Note**: The rule **name** is optional, but can be used to change the name of existing rule. If not provided, existing name will remain (unchanged).
 */
export type UpdateSellerReturnResponseRuleConditionInput = {
  /** This object is used to set the various conditions that an item and return request must meet to trigger the rule. */
  conditionSet: ReturnRuleConditionSetInput;
  /**
   * This optional seller-defined field can be used to set or modify the name of the rule.
   *
   * **Note**: If a rule name is not provided, the existing name will remain (unchanged).
   *
   * **Requirements:**
   * - the name must be unique. No two rules can have the same name
   * - the name must use characters fromteh following set: [A-Z, a-z, 0-9, hyphen(-), underscore(_), period(.), colon(:), comma(,), apostrophe(')]
   *
   * **Maximum length**: 100 characters
   */
  name?: string | null | undefined;
  /** The unique identifier of the return rule to be updated. */
  ruleId: string | number;
};

/** This input type defines the payload for the **updateSellerReturnResponseRulesPriorities** mutation. This mutation updates the order that the seller's return response rules should be executed. To reorder the rules, provide all `ruleIds` in the list, regardless of their status (enabled or disabled). Only the priority is updated (rule status remains unchanged, disabled rules will continue to stay disabled). Once updated, the active rules are evaluated in the order specified. */
export type UpdateSellerReturnResponseRulesPrioritiesInput = {
  /** The eBay marketplace where the item is **listed/published** (e.g., EBAY_US, EBAY_DE, EBAY_UK). */
  listingMarketplace: ListingMarketplace;
  /** A list of one or more `ruleIds` arranged in the desired priority order. The first rule in the list represents the highest priority. All existing rules, regardless of their status (enabled or disabled), must be included in the input list or an error will be returned. */
  prioritizedRuleIds: Array<string | number>;
};

/** This input type defines the payload for the **updateSellerReturnRuleStatus** mutation, which allows the seller to enable or disable a seller's rule. */
export type UpdateSellerReturnRuleStatusInput = {
  /** The unique identifier of the return rule to enable/disable. */
  ruleId: string | number;
  /**
   * The status can be `ENABLED` or `DISABLED`:
   * - `ENABLED`: The rule is evaluated according to its assigned priority (lower priority number execute first). The first rule that meets the specified conditions will be applied to the return request
   * - `DISABLED`: The rule is not evaluated and will be skipped
   */
  status: ReturnPreferenceStatus;
};

/** This input type defines the payload for the **updateSellerReturnToAddressRuleCondition** mutation, which creates or updates a single automation return rule. */
export type UpdateSellerReturnToAddressRuleConditionInput = {
  /** This object is used to set or modify the address routing strategy for the return-to-address rule. */
  addressRoute: ReturnToAddressRouteInput;
  /**
   * This object is used to set the various conditions that an item and return request must meet to trigger the rule.
   *
   * **Note**: For an existing return-to-address rule, all specified conditions provided in each of the fields will overwrite existing conditions for the rule.
   */
  conditionSet: ReturnRuleConditionSetInput;
  /**
   * This optional seller-defined field can be used to set or modify the name of the rule.
   *
   * **Note**: If a rule name is not provided, the existing name will remain (unchanged).
   *
   * **Requirements:**
   * - the name must be unique. No two rules can have the same name
   * - the name must use characters from the following set: [A-Z, a-z, 0-9, hyphen(-), underscore(_), period(.), colon(:), comma(,), apostrophe(')]
   *
   * **Maximum length**: 100 characters
   */
  name?: string | null | undefined;
  /** The unique identifier of the return rule to be updated. */
  ruleId: string | number;
};

/** This input type defines the payload for the **updateSellerReturnToAddressRulesPriorities** mutation, which updates the order in which the seller's return address rules should be executed. To reorder the rules, provide all `ruleIds` in the list, regardless of their status. Only the priority is updated (rule status remains unchanged, disabled rules will continue to stay disabled). Once updated, enabled rules are evaluated in the order specified. */
export type UpdateSellerReturnToAddressRulesPrioritiesInput = {
  /** This enumerated value is the marketplace where the item is **listed/published** (for example, EBAY_US, EBAY_DE, EBAY_UK). All listings published on this marketplace inherit these preferences. */
  listingMarketplace: ListingMarketplace;
  /** A list of one or more `ruleIds` arranged in the desired priority order. The first rule in the list represents the highest priority. All existing rules, regardless of their status (enabled or disabled), must be included in the input list or an error will be returned. */
  prioritizedRuleIds: Array<string | number>;
};

/** This input type defines the payload for the **updateSellerRmaPreference** mutation, which when enabled, allows the seller to provide a Return Merchandise Authorization (RMA) number as part of the return shipment lifecycle. */
export type UpdateSellerRmaPreferenceInput = {
  /** This enumerated value is the marketplace where the item is **listed/published** (for example, `EBAY_US`, EBAY_DE`, `EBAY_UK`). All listings published on this marketplace inherit these preferences. */
  listingMarketplace: ListingMarketplace;
  /** If enabled, an RMA is required for returns. This setting is marketplace specific. */
  rmaPreference: RmaPreferenceInput;
};

/** This enumerated type provides context for the refund adjustment or deduction applied in accordance with the applicable return policy. */
export type WithholdReturnRefundReasonInput =
  /** This enumeration value indicates that item was returned in a damaged condition, which has resulted in a loss of value. */
  | 'RETURNED_IN_DAMAGED_CONDITION'
  /** This enumeration value indicates that item was returned in a used condition, which has resulted in a loss of value. */
  | 'RETURNED_IN_USED_CONDITION'
  /** This enumeration value indicates that item was returned with missing parts, which has resulted in a loss of value. */
  | 'RETURNED_WITH_MISSING_PARTS';

export type AppendSellerReturnResponseRuleMutationVariables = Exact<{
  input: AppendSellerReturnResponseRuleInput;
}>;


export type AppendSellerReturnResponseRuleMutation = { appendSellerReturnResponseRule:
    | { __typename: 'ReturnResponseRule', ruleId: string, name: string, priority: number, status:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , responseStrategy:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
          | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ categoryId: string }> }
          | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
          | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
          | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
            > }
          | { __typename: 'ReturnRefundRangeCondition', minRefundAmount: { currency: CurrencyAlpha3Code | null, value: string }, maxRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } | null }
          | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
        > } }
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorMessage: string, errorCode: string }
    | { __typename: 'ReturnRuleInvalidConditionsError', errorCode: string, errorMessage: string, ruleConditionViolation: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'ReturnRuleLimitExceededError', errorCode: string, errorMessage: string, maxAllowed: number }
    | { __typename: 'ReturnRuleMissingConditionError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleNameError', errorCode: string, errorMessage: string, containsInvalidCharacters: boolean, duplicateRuleName: boolean, nameConstraint: { allowedPattern: string, characterLimit: { minLength: number, maxLength: number } } }
   };

export type AppendSellerReturnToAddressRuleMutationVariables = Exact<{
  input: AppendSellerReturnToAddressRuleInput;
}>;


export type AppendSellerReturnToAddressRuleMutation = { appendSellerReturnToAddressRule:
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleInvalidConditionsError', errorCode: string, errorMessage: string, ruleConditionViolation: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'ReturnRuleLimitExceededError', errorCode: string, errorMessage: string, maxAllowed: number }
    | { __typename: 'ReturnRuleMissingConditionError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleNameError', containsInvalidCharacters: boolean, duplicateRuleName: boolean, errorCode: string, errorMessage: string, nameConstraint: { allowedPattern: string, characterLimit: { maxLength: number, minLength: number } } }
    | { __typename: 'ReturnToAddressRequiredError', errorCode: string, errorMessage: string, addressRoutingStrategy:
        | { displayText: string, code: string }
        | { displayText: string, code: string }
        | { displayText: string, code: string }
       }
    | { __typename: 'ReturnToAddressRule', name: string, priority: number, ruleId: string, addressRoutingStrategy:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
          | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ id: string }> }
          | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
          | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
          | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
            > }
          | { __typename: 'ReturnRefundRangeCondition', maxRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, minRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } }
          | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
        > }, status:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
       }
    | { __typename: 'ReturnToAddressValidationError', errorCode: string, errorMessage: string, invalidAddressId: string }
   };

export type ApproveContractCancellationMutationVariables = Exact<{
  input: ApproveContractCancellationInput;
}>;


export type ApproveContractCancellationMutation = { approveContractCancellation:
    | { __typename: 'ApproveContractCancellationSuccess', contractCancellation:
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null }
       }
    | { __typename: 'ContractCancellationActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ContractCancellationNotFoundError', errorCode: string, errorMessage: string, requestedContractCancellationId: string }
    | { __typename: 'RefundAuthorizationFailedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundBlockedByPaymentDisputeError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentDeclinedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInsufficientFundsError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInvalidError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundProcessingError', errorCode: string, errorMessage: string }
   };

export type ApproveReturnMutationVariables = Exact<{
  input: ApproveReturnInput;
}>;


export type ApproveReturnMutation = { approveReturn:
    | { __typename: 'ApproveReturnInputValidationError', errorCode: string, errorMessage: string, violations: Array<{ code: string, displayMessage: string }> }
    | { __typename: 'OrderReturn', returnId: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { __typename: 'ApproveReturnAction', code: string, displayText: string }
        | { __typename: 'DeclineReturnAction', code: string, displayText: string }
        | { __typename: 'NegotiateOnReturnAction', code: string, displayText: string }
        | { __typename: 'ProcessReturnRefundAction', code: string, displayText: string }
        | { __typename: 'ProvideRmaNumberReturnAction', code: string, displayText: string }
        | { __typename: 'ProvideShipmentInfoReturnAction', code: string, displayText: string }
        | { __typename: 'RecordReturnReceivedAction', code: string, displayText: string }
        | { __typename: 'ReturnReferralAction', code: string, displayText: string, referralReasons: Array<
            | { __typename: 'DamagedItemReturned', code: string, displayText: string }
            | { __typename: 'NoRefundForReturnShipping', code: string, displayText: string }
            | { __typename: 'OtherReferralReason', code: string, displayText: string }
            | { __typename: 'ReceivedEmptyBox', code: string, displayText: string }
            | { __typename: 'RefundNotReceived', code: string, displayText: string }
            | { __typename: 'RefundedBuyer' }
            | { __typename: 'ReplacementSent' }
            | { __typename: 'ReturnNotReceived', code: string, displayText: string }
            | { __typename: 'ReturnedWrongItem', code: string, displayText: string }
            | { __typename: 'UnableToReachAgreement', code: string, displayText: string }
            | { __typename: 'UnresponsiveTradingPartner', code: string, displayText: string }
          > }
        | { __typename: 'SendMessageReturnAction', code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type AttachReturnShipmentLabelMutationVariables = Exact<{
  input: AttachReturnShipmentLabelInput;
}>;


export type AttachReturnShipmentLabelMutation = { attachReturnShipmentLabel:
    | { __typename: 'AttachReturnShipmentLabelInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { __typename: 'ReturnShippingCarrierNameViolation', code: string, displayMessage: string, containsInvalidCharacters: boolean, exceededLength: boolean, constraint: { characterLimit: { minLength: number, maxLength: number } } }
        | { __typename: 'ReturnTrackingNumberViolation', code: string, displayMessage: string, containsInvalidCharacters: boolean, exceededLength: boolean, duplicateTrackingNumber: boolean, constraint: { characterLimit: { minLength: number, maxLength: number } } }
      > }
    | { __typename: 'MultipleReturnLabelsNotSupportedError', errorCode: string, errorMessage: string }
    | { __typename: 'OrderReturn', returnId: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
    | { __typename: 'ReturnShipmentLabelNotFoundError', errorCode: string, errorMessage: string, requestedDocumentId: Array<string> }
    | { __typename: 'ReturnShippingLabelRequiredError', errorCode: string, errorMessage: string }
   };

export type BulkUpdateItemCommitmentTagsMutationVariables = Exact<{
  input: BulkUpdateItemCommitmentTagsInput;
}>;


export type BulkUpdateItemCommitmentTagsMutation = { bulkUpdateItemCommitmentTags:
    | { __typename: 'BulkUpdateItemCommitmentTagsCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ inputItemCommitmentId: string, errorCode: string, displayMessage: string, retryable: boolean }> }
    | { __typename: 'BulkUpdateItemCommitmentTagsPartialFailure', errorCode: string, errorMessage: string, updatedItemCommitments: Array<{ itemCommitmentId: string }>, failures: Array<{ inputItemCommitmentId: string, errorCode: string, displayMessage: string, retryable: boolean }> }
    | { __typename: 'BulkUpdateItemCommitmentTagsSuccess', updatedItemCommitments: Array<{ itemCommitmentId: string }> }
   };

export type BulkUpdateOrderTagsMutationVariables = Exact<{
  input: BulkUpdateOrderTagsInput;
}>;


export type BulkUpdateOrderTagsMutation = { bulkUpdateOrderTags:
    | { __typename: 'BulkUpdateOrderTagsCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ displayMessage: string, errorCode: string, inputOrderId: string, retryable: boolean }> }
    | { __typename: 'BulkUpdateOrderTagsPartialFailure', errorCode: string, errorMessage: string, failures: Array<{ displayMessage: string, errorCode: string, inputOrderId: string, retryable: boolean }>, updatedOrders: Array<{ orderId: string | null, orderTags: { tags: Array<string> | null, sellerAcknowledged: boolean | null } | null }> }
    | { __typename: 'BulkUpdateOrderTagsSuccess', updatedOrders: Array<{ orderId: string | null, orderTags: { sellerAcknowledged: boolean | null, tags: Array<string> | null } | null }> }
   };

export type BulkUpdatePurchaseQuotesMutationVariables = Exact<{
  input: BulkUpdatePurchaseQuotesInput;
}>;


export type BulkUpdatePurchaseQuotesMutation = { bulkUpdatePurchaseQuotes:
    | { __typename: 'BulkUpdatePurchaseQuotesCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ inputPurchaseQuoteId: string, errorCode: string, displayMessage: string, retryable: boolean }> }
    | { __typename: 'BulkUpdatePurchaseQuotesPartialFailure', errorCode: string, errorMessage: string, updatedPurchaseQuotes: Array<{ purchaseQuoteId: string }>, failures: Array<{ inputPurchaseQuoteId: string, errorCode: string, displayMessage: string, retryable: boolean }> }
    | { __typename: 'BulkUpdatePurchaseQuotesSuccess', updatedPurchaseQuotes: Array<{ purchaseQuoteId: string }> }
   };

export type CommitToPurchaseMutationVariables = Exact<{
  input: CommitToPurchaseInput;
}>;


export type CommitToPurchaseMutation = { commitToPurchase:
    | { __typename: 'CommitToPurchaseBusinessRulesViolated', errorCode: string, errorMessage: string, violations: Array<
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
      > }
    | { __typename: 'CommitToPurchaseSuccess', commitment: { itemCommitmentId: string } }
    | { __typename: 'ReferenceArgumentsNotFound', argumentNames: Array<string>, errorCode: string, errorMessage: string }
   };

export type ContractCancellationQueryVariables = Exact<{
  input: ContractCancellationInput;
}>;


export type ContractCancellationQuery = { contractCancellation:
    | { __typename: 'ContractCancellationNotFoundError', errorCode: string, errorMessage: string, requestedContractCancellationId: string }
    | { __typename: 'ContractCancellationSuccess', contractCancellation:
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }
       }
   };

export type CreateItemCommitmentCancellationMutationVariables = Exact<{
  input: CreateItemCommitmentCancellationInput;
}>;


export type CreateItemCommitmentCancellationMutation = { createItemCommitmentCancellation:
    | { __typename: 'CreateItemCommitmentCancellationSuccess', itemCommitmentCancellation: { cancellationId: string, closedAt: string | null, status:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
         } }
    | { __typename: 'ItemCommitmentCancellationEligibilityError', errorCode: string, errorMessage: string, ineligibilityReasons: Array<
        | { __typename: 'CancellationItemCommitmentIneligible', code: string, displayMessage: string, itemCommitmentId: string }
        | { __typename: 'ItemCommitmentCancellationConflictWithWindowElapsed', code: string, displayMessage: string, itemCommitmentId: string }
        | { __typename: 'ItemCommitmentCancellationExistsConflict', code: string, displayMessage: string, itemCommitmentId: string }
        | { __typename: 'ItemCommitmentCancellationReasonNotAllowed', code: string, displayMessage: string, itemCommitmentId: string, availableReasons: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           | null> }
      > }
    | { __typename: 'ItemCommitmentNotFoundError', errorCode: string, errorMessage: string, itemCommitmentId: string }
   };

export type CreateOrderCancellationMutationVariables = Exact<{
  input: CreateOrderCancellationInput;
}>;


export type CreateOrderCancellationMutation = { createOrderCancellation:
    | { __typename: 'CreateOrderCancellationSuccess', orderCancellation: { cancellationId: string, status:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
         } }
    | { __typename: 'OrderCancellationEligibilityError', errorCode: string, errorMessage: string, ineligibilityReasons: Array<
        | { __typename: 'CancellationOrderIneligible', code: string, displayMessage: string, orderId: string }
        | { __typename: 'OrderCancellationConflictWithWindowElapsed', code: string, displayMessage: string, orderId: string }
        | { __typename: 'OrderCancellationExistsConflict', code: string, displayMessage: string, orderId: string }
        | { __typename: 'OrderCancellationReasonNotAllowed', code: string, displayMessage: string, orderId: string, availableReasons: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           | null> }
      > }
    | { __typename: 'OrderLineItemCancellationEligibilityError', errorCode: string, errorMessage: string, ineligibilityReasons: Array<
        | { code: string, displayMessage: string, orderLineItemIds: Array<string> }
        | { code: string, displayMessage: string, orderLineItemIds: Array<string> }
        | { code: string, displayMessage: string, orderLineItemIds: Array<string> }
        | { code: string, displayMessage: string, orderLineItemIds: Array<string> }
        | { code: string, displayMessage: string, orderLineItemIds: Array<string> }
        | { code: string, displayMessage: string, orderLineItemIds: Array<string> }
      > }
    | { __typename: 'OrderNotFoundError', errorCode: string, errorMessage: string, orderId: string }
    | { __typename: 'RefundAuthorizationFailedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundBlockedByPaymentDisputeError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentDeclinedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInsufficientFundsError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInvalidError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundProcessingError', errorCode: string, errorMessage: string }
   };

export type CreatePurchaseQuoteMutationVariables = Exact<{
  input: CreatePurchaseQuoteInput;
}>;


export type CreatePurchaseQuoteMutation = { createPurchaseQuote:
    | { __typename: 'CreatePurchaseQuoteBusinessError', errorCode: string, errorMessage: string, retryable: boolean }
    | { __typename: 'CreatePurchaseQuoteSuccess', purchaseQuote: { purchaseQuoteId: string } | null }
   };

export type CreatePurchaseQuoteCancellationMutationVariables = Exact<{
  input: CreatePurchaseQuoteCancellationInput;
}>;


export type CreatePurchaseQuoteCancellationMutation = { createPurchaseQuoteCancellation:
    | { __typename: 'CreatePurchaseQuoteCancellationSuccess', purchaseQuoteCancellation: { cancellationId: string, status:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
         } }
    | { __typename: 'PurchaseQuoteCancellationEligibilityError', errorCode: string, errorMessage: string, ineligibilityReasons: Array<
        | { __typename: 'CancellationPurchaseQuoteIneligible', code: string, displayMessage: string, purchaseQuoteId: string }
        | { __typename: 'PurchaseQuoteCancellationConflictWithWindowElapsed', code: string, displayMessage: string, purchaseQuoteId: string }
        | { __typename: 'PurchaseQuoteCancellationExistsConflict', code: string, displayMessage: string, purchaseQuoteId: string }
        | { __typename: 'PurchaseQuoteCancellationReasonNotAllowed', code: string, displayMessage: string, purchaseQuoteId: string, availableReasons: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           | null> }
      > }
    | { __typename: 'PurchaseQuoteNotFoundError', errorCode: string, errorMessage: string, purchaseQuoteId: string }
   };

export type DeclineContractCancellationMutationVariables = Exact<{
  input: DeclineContractCancellationInput;
}>;


export type DeclineContractCancellationMutation = { declineContractCancellation:
    | { __typename: 'ContractCancellationActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ContractCancellationNotFoundError', errorCode: string, errorMessage: string, requestedContractCancellationId: string }
    | { __typename: 'DeclineCancellationInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { __typename: 'CancellationShippedDateViolation', code: string, displayMessage: string, constraint: { fromDate: string, toDate: string } }
        | { __typename: 'CancellationShippingCarrierCodeViolation', exceededLength: boolean, containsInvalidCharacters: boolean, code: string, displayMessage: string, constraint: { characterLimit: { minLength: number, maxLength: number } } }
        | { __typename: 'CancellationTrackingNumberViolation', exceededLength: boolean, containsInvalidCharacters: boolean, code: string, displayMessage: string, constraint: { characterLimit: { minLength: number, maxLength: number } } }
      > }
    | { __typename: 'DeclineContractCancellationSuccess', contractCancellation:
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null }
       }
   };

export type DeclineReturnMutationVariables = Exact<{
  input: DeclineReturnInput;
}>;


export type DeclineReturnMutation = { declineReturn:
    | { __typename: 'DeclineReturnInputValidationError', errorCode: string, errorMessage: string, violations: Array<{ __typename: 'ReturnNoteViolation', code: string, displayMessage: string, exceededLength: boolean, constraint: { characterLimit: { minLength: number, maxLength: number } } }> }
    | { __typename: 'OrderReturn', returnId: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { __typename: 'ApproveReturnAction', code: string, displayText: string }
        | { __typename: 'DeclineReturnAction', code: string, displayText: string }
        | { __typename: 'NegotiateOnReturnAction', code: string, displayText: string }
        | { __typename: 'ProcessReturnRefundAction', code: string, displayText: string }
        | { __typename: 'ProvideRmaNumberReturnAction', code: string, displayText: string }
        | { __typename: 'ProvideShipmentInfoReturnAction', code: string, displayText: string }
        | { __typename: 'RecordReturnReceivedAction', code: string, displayText: string }
        | { __typename: 'ReturnReferralAction', code: string, displayText: string, referralReasons: Array<
            | { __typename: 'DamagedItemReturned', code: string, displayText: string }
            | { __typename: 'NoRefundForReturnShipping', code: string, displayText: string }
            | { __typename: 'OtherReferralReason', code: string, displayText: string }
            | { __typename: 'ReceivedEmptyBox', code: string, displayText: string }
            | { __typename: 'RefundNotReceived', code: string, displayText: string }
            | { __typename: 'RefundedBuyer' }
            | { __typename: 'ReplacementSent' }
            | { __typename: 'ReturnNotReceived', code: string, displayText: string }
            | { __typename: 'ReturnedWrongItem', code: string, displayText: string }
            | { __typename: 'UnableToReachAgreement', code: string, displayText: string }
            | { __typename: 'UnresponsiveTradingPartner', code: string, displayText: string }
          > }
        | { __typename: 'SendMessageReturnAction', code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type DeleteSellerReturnRuleMutationVariables = Exact<{
  input: DeleteSellerReturnRuleInput;
}>;


export type DeleteSellerReturnRuleMutation = { deleteSellerReturnRule:
    | { __typename: 'DeleteSellerReturnRuleSuccess', ruleId: string, name: string }
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleNotFoundError', errorCode: string, errorMessage: string, requestedRuleId: string }
   };

export type ItemCommitmentsQueryVariables = Exact<{
  input: ItemCommitmentsInput;
}>;


export type ItemCommitmentsQuery = { itemCommitments: { buyerItemCommitments: { itemCommitments: Array<{ itemCommitmentId: string, createdAt: string, updatedAt: string, committedMarketplace: Marketplace, state:
          | { __typename: 'ItemCommitmentAbandoned', label: string }
          | { __typename: 'ItemCommitmentActive', label: string }
          | { __typename: 'ItemCommitmentCancelled', label: string, cancelledAt: string, reason: string | null }
          | { __typename: 'ItemCommitmentCompleted', label: string }
          | { __typename: 'ItemCommitmentLocked', label: string }
        , cancellation: { cancellationId: string, lineItems: Array<{ cancellationLineItemId: string, cancelledQuantity: number | null, requestedQuantity: number }> } | null, refunds: Array<{ refundId: string }> | null, buyer: { userId: string }, seller: { userId: string }, totals: { committedTotal: { original: { value: string, currency: CurrencyAlpha3Code | null } } }, lineItem: { quantity: number, item: { itemId: string }, purchaseFlow:
            | { __typename: 'PurchaseFlowAuction', label: string }
            | { __typename: 'PurchaseFlowBestOffer', label: string }
            | { __typename: 'PurchaseFlowBuyItNow', label: string }
            | { __typename: 'PurchaseFlowCommitToBuy', label: string }
            | { __typename: 'PurchaseFlowRequestTotal', label: string }
            | { __typename: 'PurchaseFlowSellerInitiatedOffer', label: string }
           | null } }>, pagination: { nextCursor: string | null, previousCursor: string | null } } } };

export type ItemCommitmentsByIdsQueryVariables = Exact<{
  input: ItemCommitmentsByIdsInput;
}>;


export type ItemCommitmentsByIdsQuery = { itemCommitmentsByIds:
    | { __typename: 'ItemCommitmentsByIdsCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ errorCode: string, displayMessage: string, inputItemCommitmentId: string, retryable: boolean }> }
    | { __typename: 'ItemCommitmentsByIdsPartialFailure', errorCode: string, errorMessage: string, itemCommitments: Array<{ itemCommitmentId: string, createdAt: string, updatedAt: string }> | null, failures: Array<{ errorCode: string, displayMessage: string, inputItemCommitmentId: string, retryable: boolean }> }
    | { __typename: 'ItemCommitmentsByIdsSuccess', itemCommitments: Array<{ itemCommitmentId: string, createdAt: string, updatedAt: string, state:
          | { __typename: 'ItemCommitmentAbandoned', label: string }
          | { __typename: 'ItemCommitmentActive', label: string, fundingState:
              | { __typename: 'PaymentsCompleted', label: string }
              | { __typename: 'PaymentsFailure', label: string }
              | { __typename: 'PaymentsInProgress', label: string }
              | { __typename: 'PaymentsNotStarted', label: string }
            , fulfillmentState:
              | { __typename: 'FulfillmentCompleted', label: string, completedAt: string | null }
              | { __typename: 'FulfillmentInProgress', label: string, startedAt: string }
              | { __typename: 'FulfillmentNotStarted', label: string }
              | { __typename: 'FulfillmentPartiallyStarted' }
            , cancelState:
              | { __typename: 'ContractCancelCompleted', label: string, completedAt: string, refundOutcome: string | null }
              | { __typename: 'ContractCancelPending', label: string, startedAt: string }
              | { __typename: 'ContractCancelRejected', label: string, rejectedAt: string | null, reason: string | null }
              | { __typename: 'ContractCancelRequested', label: string, requestedAt: string | null }
             | null, returnState:
              | { __typename: 'ItemCommitmentReturnClosed', label: string }
              | { __typename: 'ItemCommitmentReturnRequested', label: string }
             | null }
          | { __typename: 'ItemCommitmentCancelled', label: string, cancelledAt: string, reason: string | null, cancelState:
              | { __typename: 'ContractCancelCompleted', label: string, completedAt: string, refundOutcome: string | null }
              | { __typename: 'ContractCancelPending', label: string, startedAt: string }
              | { __typename: 'ContractCancelRejected', label: string, rejectedAt: string | null, reason: string | null }
              | { __typename: 'ContractCancelRequested', label: string, requestedAt: string | null }
             | null }
          | { __typename: 'ItemCommitmentCompleted', label: string }
          | { __typename: 'ItemCommitmentLocked', label: string }
         }> | null }
   };

export type MarkItemCommitmentsPaidMutationVariables = Exact<{
  input: MarkItemCommitmentsPaidInput;
}>;


export type MarkItemCommitmentsPaidMutation = { markItemCommitmentsPaid:
    | { __typename: 'MarkItemCommitmentsPaidCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ inputItemCommitmentId: string, errorCode: string, displayMessage: string, retryable: boolean }> }
    | { __typename: 'MarkItemCommitmentsPaidPartialFailure', errorCode: string, errorMessage: string, markPaidItemCommitments: Array<{ itemCommitmentId: string }>, failures: Array<{ inputItemCommitmentId: string, errorCode: string, displayMessage: string, retryable: boolean }> }
    | { __typename: 'MarkItemCommitmentsPaidSuccess', markPaidItemCommitments: Array<{ itemCommitmentId: string }> }
   };

export type MarkOrdersPaidMutationVariables = Exact<{
  input: MarkOrdersPaidInput;
}>;


export type MarkOrdersPaidMutation = { markOrdersPaid:
    | { __typename: 'MarkOrdersPaidCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ errorCode: string, displayMessage: string, inputOrderId: string, retryable: boolean }> }
    | { __typename: 'MarkOrdersPaidPartialFailure', errorCode: string, errorMessage: string, markPaidOrders: Array<{ orderId: string | null, placedAt: string, updatedAt: string, logistics: { fulfillmentPlan: Array<{ planType: string, logisticsPlanSteps: Array<
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
            > | null }> | null }, orderState:
          | { __typename: 'OrderAbandoned', label: string, abandonedAt: string, reason: string | null }
          | { __typename: 'OrderCancelled', label: string, cancelledAt: string, reason: string | null }
          | { __typename: 'OrderConfirmed', label: string, confirmedAt: string, fundingState:
              | { __typename: 'PaymentsCompleted', label: string }
              | { __typename: 'PaymentsFailure', label: string }
              | { __typename: 'PaymentsInProgress', label: string }
              | { __typename: 'PaymentsNotStarted', label: string }
             }
          | { __typename: 'OrderPlaced', label: string }
         }>, failures: Array<{ errorCode: string, displayMessage: string, inputOrderId: string, retryable: boolean }> }
    | { __typename: 'MarkOrdersPaidSuccess', markPaidOrders: Array<{ orderId: string | null, placedAt: string, updatedAt: string, logistics: { fulfillmentPlan: Array<{ planType: string, logisticsPlanSteps: Array<
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
            > | null }> | null }, orderState:
          | { __typename: 'OrderAbandoned', label: string, abandonedAt: string, reason: string | null }
          | { __typename: 'OrderCancelled', label: string, cancelledAt: string, reason: string | null }
          | { __typename: 'OrderConfirmed', label: string, confirmedAt: string, fundingState:
              | { __typename: 'PaymentsCompleted', label: string }
              | { __typename: 'PaymentsFailure', label: string }
              | { __typename: 'PaymentsInProgress', label: string }
              | { __typename: 'PaymentsNotStarted', label: string }
             }
          | { __typename: 'OrderPlaced', label: string }
         }> }
   };

export type OrderInquiryQueryVariables = Exact<{
  input: OrderInquiryInput;
}>;


export type OrderInquiryQuery = { orderInquiry:
    | { __typename: 'OrderInquiryNotFoundError', errorCode: string, errorMessage: string, inquiryId: string }
    | { __typename: 'OrderInquirySuccess', orderInquiry: { __typename: 'ItemNotReceivedInquiry', inquiryId: string, createdAt: string, closedAt: string | null, initiator: PostPurchaseActorRole, responder: PostPurchaseActorRole, inquirers: Array<PostPurchaseActorRole>, status:
          | { __typename: 'OrderInquiryClosed', code: string, displayText: string }
          | { __typename: 'OrderInquiryOpen', code: string, displayText: string }
        , lineItems: Array<{ inquiryLineItemId: string, quantity: number | null, orderLineItem: { orderLineItemId: string } }>, sellerAvailableActions: { respondByAction: { responseDueAt: string, respondAction:
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
             } | null, secondaryActions: Array<
            | { __typename: 'OrderInquiryCloseAction', code: string, displayText: string }
            | { __typename: 'OrderInquiryProvideInfoAction', code: string, displayText: string }
            | { __typename: 'OrderInquiryReferralAction', code: string, displayText: string, referralReasons: Array<
                | { __typename: 'BuyerConfirmedDelivery', code: string, displayText: string }
                | { __typename: 'ConfirmedDelivery', code: string, displayText: string }
                | { __typename: 'HeldAtCustoms' }
                | { __typename: 'OtherReferral' }
                | { __typename: 'RefundNotReceived' }
                | { __typename: 'RefundedBuyer', code: string, displayText: string }
                | { __typename: 'ReplacementSent' }
                | { __typename: 'SellerConfirmedShipment' }
                | { __typename: 'UnableToReachAgreement' }
                | { __typename: 'UnresponsiveTradingPartner' }
              > }
            | { __typename: 'OrderInquiryRefundAction', code: string, displayText: string }
          > | null } | null, requestedInformation: Array<
          | { __typename: 'ShipmentTrackingInformationRequested', requester: PostPurchaseActorRole, requestedAt: string }
          | { __typename: 'SignatureConfirmationRequested', requester: PostPurchaseActorRole, requestedAt: string }
        > | null, providedInformation: Array<{ submitter: PostPurchaseActorRole, submittedAt: string, submittedInformation: Array<
            | { __typename: 'OrderInquiryShipmentTracking', trackingNumber: string, shippingCarrier: { carrierCode: string, unsupportedCarrierName: string | null } }
            | { __typename: 'OrderInquirySignatureConfirmation', trackingNumber: string, signatureConfirmationProof: { documentId: string, filenameExtension: FilenameExtension, documentName: string, uploadedAt: string } }
          > }>, cases: Array<{ caseId: string, initiator: PostPurchaseActorRole, status:
            | { __typename: 'PostPurchaseCaseClosed', code: string, displayText: string }
            | { __typename: 'PostPurchaseCaseOnHold' }
            | { __typename: 'PostPurchaseCaseOpen', code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }> | null } | null }
   | null };

export type OrderLineItemsByIdsQueryVariables = Exact<{
  input: OrderLineItemsByIdsInput;
}>;


export type OrderLineItemsByIdsQuery = { orderLineItemsByIds:
    | { __typename: 'OrderLineItemsByIdsCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ errorCode: string, displayMessage: string, inputLineItemId: string, retryable: boolean }> }
    | { __typename: 'OrderLineItemsByIdsPartialFailure', errorCode: string, errorMessage: string, lineItems: Array<{ orderLineItemId: string, createdAt: string, updatedAt: string }>, failures: Array<{ errorCode: string, displayMessage: string, inputLineItemId: string, retryable: boolean }> }
    | { __typename: 'OrderLineItemsByIdsSuccess', lineItems: Array<{ orderLineItemId: string, createdAt: string, updatedAt: string }> }
   };

export type OrderReturnQueryVariables = Exact<{
  input: OrderReturnInput;
  scenario: ExchangeAmountScenario;
}>;


export type OrderReturnQuery = { orderReturn:
    | { __typename: 'OrderReturn', returnId: string, requester: PostPurchaseActorRole, requestedAt: string, closedAt: string | null, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
      , returnLineItems: Array<{ returnLineItemId: string, requestedQuantity: number | null, returnNote: string | null, returnReason:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
          | { code: string, displayText: string }
        , orderLineItem: { orderLineItemId: string }, listingRestockTasks: Array<{ __typename: 'PostPurchaseListingRelistTask', relistStatus:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           | null, relistedListing: { __typename: 'ListingReference', listingId: string } | null }> | null }>, returnNegotiation: { latestReturnOffer: { status:
            | { __typename: 'ReturnOfferAccepted', code: string, displayText: string }
            | { __typename: 'ReturnOfferDeclined', code: string, displayText: string }
            | { __typename: 'ReturnOfferExpired', code: string, displayText: string }
            | { __typename: 'ReturnOfferPending', code: string, displayText: string }
          , proposedTerm: Array<{ __typename: 'KeepItemPartialRefundTerm', itemPriceRefundPercentage: number | null, itemShippingPriceWaived: boolean | null, refundAmount: { original: { value: string, currency: CurrencyAlpha3Code | null }, exchangeScenario:
                | { __typename: 'ExchangeAmount', exchangeRate: string | null, exchangeAt: string | null, amount: { value: string, currency: CurrencyAlpha3Code | null } }
                | { __typename: 'InvalidExchangeScenarioInputError', errorCode: string, errorMessage: string }
               | null }, returnLineItem: { returnLineItemId: string, requestedQuantity: number | null, returnNote: string | null, returnReason:
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
              , orderLineItem: { orderLineItemId: string } } }> } } | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type OrdersQueryVariables = Exact<{
  input: OrdersInput;
}>;


export type OrdersQuery = { orders: { sellerOrders: { orders: Array<{ orderId: string | null, placedAt: string, updatedAt: string, logistics: { fulfillmentPlan: Array<{ planType: string, logisticsPlanSteps: Array<
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
            > | null }> | null }, orderState:
          | { __typename: 'OrderAbandoned', label: string, abandonedAt: string, reason: string | null }
          | { __typename: 'OrderCancelled', label: string, cancelledAt: string, reason: string | null }
          | { __typename: 'OrderConfirmed', label: string, confirmedAt: string, fundingState:
              | { __typename: 'PaymentsCompleted', label: string }
              | { __typename: 'PaymentsFailure', label: string }
              | { __typename: 'PaymentsInProgress', label: string }
              | { __typename: 'PaymentsNotStarted', label: string }
             }
          | { __typename: 'OrderPlaced', label: string }
         }>, pagination: { nextCursor: string | null, previousCursor: string | null } } } };

export type OrdersByIdsQueryVariables = Exact<{
  input: OrdersByIdsInput;
}>;


export type OrdersByIdsQuery = { ordersByIds:
    | { __typename: 'OrdersByIdsCompleteFailure', errorMessage: string, errorCode: string, failures: Array<{ errorCode: string, displayMessage: string, inputOrderId: string, retryable: boolean }> }
    | { __typename: 'OrdersByIdsPartialFailure', errorMessage: string, errorCode: string, orders: Array<{ orderId: string | null, placedAt: string, updatedAt: string, logistics: { fulfillmentPlan: Array<{ planType: string, logisticsPlanSteps: Array<
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
            > | null }> | null } }>, failures: Array<{ errorCode: string, displayMessage: string, inputOrderId: string, retryable: boolean }> }
    | { __typename: 'OrdersByIdsSuccess', orders: Array<{ orderId: string | null, placedAt: string, updatedAt: string, logistics: { fulfillmentPlan: Array<{ planType: string, logisticsPlanSteps: Array<
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
              | { methodName: { id: string, displayName: string } }
            > | null }> | null } }> }
   };

export type ProcessOrderInquiryRefundMutationVariables = Exact<{
  input: ProcessOrderInquiryRefundInput;
}>;


export type ProcessOrderInquiryRefundMutation = { processOrderInquiryRefund:
    | { __typename: 'OrderInquiryActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'OrderInquiryNotFoundError', errorCode: string, errorMessage: string, inquiryId: string }
    | { __typename: 'ProcessOrderInquiryRefundSuccess', orderInquiry: { __typename: 'ItemNotReceivedInquiry', inquiryId: string, createdAt: string, closedAt: string | null, initiator: PostPurchaseActorRole, responder: PostPurchaseActorRole, inquirers: Array<PostPurchaseActorRole>, status:
          | { __typename: 'OrderInquiryClosed', code: string, displayText: string }
          | { __typename: 'OrderInquiryOpen', code: string, displayText: string }
        , lineItems: Array<{ inquiryLineItemId: string, quantity: number | null, orderLineItem: { orderLineItemId: string } }>, sellerAvailableActions: { respondByAction: { responseDueAt: string, respondAction:
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
             } | null, secondaryActions: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          > | null } | null, refunds: Array<{ refundId: string }> | null } }
    | { __typename: 'RefundAuthorizationFailedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundBlockedByPaymentDisputeError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentDeclinedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInsufficientFundsError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInvalidError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundProcessingError', errorCode: string, errorMessage: string }
   };

export type ProcessReturnRefundMutationVariables = Exact<{
  input: ProcessReturnRefundInput;
}>;


export type ProcessReturnRefundMutation = { processReturnRefund:
    | { __typename: 'MultipleRefundWithholdingsNotAllowedError', errorCode: string, errorMessage: string, maxAllowed: number, providedCount: number }
    | { __typename: 'OrderReturn', returnId: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ProcessReturnRefundInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { __typename: 'ItemPriceRefundWithholdViolation', code: string, displayMessage: string, constraint: { allowedPercentageRange: { minValue: number, maxValue: number } } }
        | { __typename: 'ShippingPriceRefundWithholdViolation', code: string, displayMessage: string }
      > }
    | { __typename: 'RefundAuthorizationFailedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundBlockedByPaymentDisputeError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentDeclinedError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInsufficientFundsError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundInstrumentInvalidError', errorCode: string, errorMessage: string }
    | { __typename: 'RefundProcessingError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnLineItemNotFoundError', errorCode: string, errorMessage: string, requestedLineItemIds: Array<string> }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type ProposeKeepItemWithPartialRefundMutationVariables = Exact<{
  input: ProposeKeepItemWithPartialRefundInput;
  scenario: ExchangeAmountScenario;
}>;


export type ProposeKeepItemWithPartialRefundMutation = { proposeKeepItemWithPartialRefund:
    | { __typename: 'MultipleRefundTermsNotAllowedError', errorCode: string, errorMessage: string, maxAllowed: number, providedCount: number }
    | { __typename: 'OrderReturn', returnId: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
      , returnNegotiation: { latestReturnOffer: { status:
            | { __typename: 'ReturnOfferAccepted', code: string, displayText: string }
            | { __typename: 'ReturnOfferDeclined', code: string, displayText: string }
            | { __typename: 'ReturnOfferExpired', code: string, displayText: string }
            | { __typename: 'ReturnOfferPending', code: string, displayText: string }
          , proposedTerm: Array<{ __typename: 'KeepItemPartialRefundTerm', itemPriceRefundPercentage: number | null, itemShippingPriceWaived: boolean | null, refundAmount: { original: { value: string, currency: CurrencyAlpha3Code | null }, exchangeScenario:
                | { __typename: 'ExchangeAmount', exchangeRate: string | null, exchangeAt: string | null, amount: { value: string, currency: CurrencyAlpha3Code | null } }
                | { __typename: 'InvalidExchangeScenarioInputError', errorCode: string, errorMessage: string }
               | null }, returnLineItem: { returnLineItemId: string, requestedQuantity: number | null, returnNote: string | null, returnReason:
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
              , orderLineItem: { orderLineItemId: string } } }> } } | null }
    | { __typename: 'ProposeKeepItemWithPartialRefundInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnLineItemNotFoundError', errorCode: string, errorMessage: string, requestedLineItemIds: Array<string> }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
    | { __typename: 'ReturnRefundTermsRequiredError', errorCode: string, errorMessage: string }
   };

export type ProvideRmaNumberMutationVariables = Exact<{
  input: ProvideRmaNumberInput;
}>;


export type ProvideRmaNumberMutation = { provideRmaNumber:
    | { __typename: 'OrderReturn', returnId: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ProvideRmaNumberInputValidationError', errorCode: string, errorMessage: string, violations: Array<{ __typename: 'ReturnRmaNumberViolation', code: string, displayMessage: string, containsInvalidCharacters: boolean, exceededLength: boolean, constraint: { rmaNumberRequired: boolean, characterLimit: { minLength: number, maxLength: number } } }> }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type ProvideShipmentInfoForItemNotReceivedInquiryMutationVariables = Exact<{
  input: ProvideShipmentInfoForItemNotReceivedInquiryInput;
}>;


export type ProvideShipmentInfoForItemNotReceivedInquiryMutation = { provideShipmentInfoForItemNotReceivedInquiry:
    | { __typename: 'OrderInquiryActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'OrderInquiryNotFoundError', errorCode: string, errorMessage: string, inquiryId: string }
    | { __typename: 'ProvideShipmentInfoForInquiryInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'ProvideShipmentInfoForItemNotReceivedInquirySuccess', orderInquiry: { __typename: 'ItemNotReceivedInquiry', inquiryId: string, closedAt: string | null, createdAt: string, initiator: PostPurchaseActorRole, inquirers: Array<PostPurchaseActorRole>, responder: PostPurchaseActorRole, providedInformation: Array<{ submitter: PostPurchaseActorRole, submittedAt: string, submittedInformation: Array<
            | { __typename: 'OrderInquiryShipmentTracking', trackingNumber: string, shippingCarrier: { carrierCode: string, unsupportedCarrierName: string | null } }
            | { __typename: 'OrderInquirySignatureConfirmation', trackingNumber: string, signatureConfirmationProof: { documentId: string, filenameExtension: FilenameExtension, documentName: string, uploadedAt: string } }
          > }>, requestedInformation: Array<
          | { requestedAt: string, requester: PostPurchaseActorRole }
          | { requestedAt: string, requester: PostPurchaseActorRole }
        > | null, status:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
         } }
   };

export type PurchaseQuoteLineItemsByIdsQueryVariables = Exact<{
  input: PurchaseQuoteLineItemsByIdsInput;
}>;


export type PurchaseQuoteLineItemsByIdsQuery = { purchaseQuoteLineItemsByIds:
    | { __typename: 'PurchaseQuoteLineItemsByIdsCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ errorCode: string, displayMessage: string, inputPurchaseQuoteLineItemId: string, retryable: boolean }> }
    | { __typename: 'PurchaseQuoteLineItemsByIdsPartialFailure', errorMessage: string, errorCode: string, purchaseQuoteLineItems: Array<{ purchaseQuoteLineItemId: string }>, failures: Array<{ errorCode: string, displayMessage: string, inputPurchaseQuoteLineItemId: string, retryable: boolean }> }
    | { __typename: 'PurchaseQuoteLineItemsByIdsSuccess', purchaseQuoteLineItems: Array<{ purchaseQuoteLineItemId: string, lineItemSource: { __typename: 'ItemCommitment', itemCommitmentId: string }, totals: { total: { original: { value: string, currency: CurrencyAlpha3Code | null } } } }> }
   };

export type PurchaseQuotesQueryVariables = Exact<{
  input: PurchaseQuotesInput;
}>;


export type PurchaseQuotesQuery = { purchaseQuotes: { sellerPurchaseQuotes: { pagination: { nextCursor: string | null, previousCursor: string | null }, purchaseQuotes: Array<{ purchaseQuoteId: string, createdAt: string, updatedAt: string, state:
          | { __typename: 'PurchaseQuoteActive', label: string }
          | { __typename: 'PurchaseQuoteCancelled', label: string, cancelledAt: string, reason: { displayName: string, id: string } | null }
          | { __typename: 'PurchaseQuoteCompleted', label: string }
          | { __typename: 'PurchaseQuoteInvalid', label: string, reason: { displayName: string, id: string } | null }
          | { __typename: 'PurchaseQuoteLocked', label: string }
          | { __typename: 'PurchaseQuoteRequested', label: string }
         }> } } };

export type PurchaseQuotesByIdsQueryVariables = Exact<{
  input: PurchaseQuotesByIdsInput;
}>;


export type PurchaseQuotesByIdsQuery = { purchaseQuotesByIds:
    | { __typename: 'PurchaseQuotesByIdsCompleteFailure', errorCode: string, errorMessage: string, failures: Array<{ displayMessage: string, errorCode: string, inputPurchaseQuoteId: string, retryable: boolean }> }
    | { __typename: 'PurchaseQuotesByIdsPartialFailure', errorCode: string, errorMessage: string, failures: Array<{ displayMessage: string, errorCode: string, inputPurchaseQuoteId: string, retryable: boolean }>, purchaseQuotes: Array<{ purchaseQuoteId: string, updatedAt: string, createdAt: string, state:
          | { __typename: 'PurchaseQuoteActive', label: string }
          | { __typename: 'PurchaseQuoteCancelled', cancelledAt: string, label: string, reason: { displayName: string, id: string } | null }
          | { __typename: 'PurchaseQuoteCompleted', label: string }
          | { __typename: 'PurchaseQuoteInvalid', label: string, reason: { displayName: string, id: string } | null }
          | { __typename: 'PurchaseQuoteLocked', label: string }
          | { __typename: 'PurchaseQuoteRequested', label: string }
         }> }
    | { __typename: 'PurchaseQuotesByIdsSuccess', purchaseQuotes: Array<{ purchaseQuoteId: string, updatedAt: string, createdAt: string, state:
          | { __typename: 'PurchaseQuoteActive', label: string }
          | { __typename: 'PurchaseQuoteCancelled', cancelledAt: string, label: string, reason: { displayName: string, id: string } | null }
          | { __typename: 'PurchaseQuoteCompleted', label: string }
          | { __typename: 'PurchaseQuoteInvalid', label: string, reason: { displayName: string, id: string } | null }
          | { __typename: 'PurchaseQuoteLocked', label: string }
          | { __typename: 'PurchaseQuoteRequested', label: string }
         }> }
   };

export type RecordReturnLabelSentOfflineMutationVariables = Exact<{
  input: RecordReturnLabelSentOfflineInput;
}>;


export type RecordReturnLabelSentOfflineMutation = { recordReturnLabelSentOffline:
    | { __typename: 'OrderReturn', returnId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'RecordReturnLabelSentOfflineInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { __typename: 'ReturnShippingCarrierNameViolation', code: string, displayMessage: string, containsInvalidCharacters: boolean, exceededLength: boolean, constraint: { characterLimit: { minLength: number, maxLength: number } } }
        | { __typename: 'ReturnTrackingNumberViolation', code: string, displayMessage: string, containsInvalidCharacters: boolean, exceededLength: boolean, duplicateTrackingNumber: boolean, constraint: { characterLimit: { minLength: number, maxLength: number } } }
      > }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type RecordReturnReceivedMutationVariables = Exact<{
  input: RecordReturnReceivedInput;
}>;


export type RecordReturnReceivedMutation = { recordReturnReceived:
    | { __typename: 'OrderReturn', returnId: string, closedAt: string | null, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
   };

export type RequestPurchaseQuoteMutationVariables = Exact<{
  input: RequestPurchaseQuoteInput;
}>;


export type RequestPurchaseQuoteMutation = { requestPurchaseQuote:
    | { __typename: 'RequestPurchaseQuoteBusinessError', errorCode: string, errorMessage: string, retryable: boolean }
    | { __typename: 'RequestPurchaseQuoteSuccess', purchaseQuote: { purchaseQuoteId: string } | null }
   };

export type SellerContractCancellationsQueryVariables = Exact<{
  input: SellerContractCancellationsInput;
}>;


export type SellerContractCancellationsQuery = { sellerContractCancellations:
    | { __typename: 'ContractCancellationInvalidDateRangeError', errorCode: string, errorMessage: string }
    | { __typename: 'ContractCancellationInvalidPageSizeError', errorCode: string, errorMessage: string, maxAllowedPageSize: number }
    | { __typename: 'ContractCancellationInvalidSearchInputError', errorCode: string, errorMessage: string }
    | { __typename: 'SellerContractCancellationsSuccess', contractCancellations: Array<
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }
        | { cancellationId: string, closedAt: string | null, requestedAt: string, requester: PostPurchaseActorRole, requesterNote: string | null, reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , refunds: Array<{ refundId: string }> | null, status:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }
      >, pagination: { nextCursor: string | null, previousCursor: string | null } }
   };

export type SellerOrderInquiriesQueryVariables = Exact<{
  input: SellerOrderInquiriesInput;
}>;


export type SellerOrderInquiriesQuery = { sellerOrderInquiries:
    | { __typename: 'OrderInquiryInvalidDateRangeError', errorCode: string, errorMessage: string }
    | { __typename: 'OrderInquiryInvalidPageSizeError', errorCode: string, errorMessage: string, maxAllowedPageSize: number, minAllowedPageSize: number, requestedPageSize: number }
    | { __typename: 'OrderInquiryInvalidSearchInputError', errorCode: string, errorMessage: string }
    | { __typename: 'SellerOrderInquiries', orderInquiries: Array<{ __typename: 'ItemNotReceivedInquiry', inquiryId: string, createdAt: string, closedAt: string | null, initiator: PostPurchaseActorRole, responder: PostPurchaseActorRole, inquirers: Array<PostPurchaseActorRole>, status:
          | { __typename: 'OrderInquiryClosed', code: string, displayText: string }
          | { __typename: 'OrderInquiryOpen', code: string, displayText: string }
        , lineItems: Array<{ inquiryLineItemId: string, quantity: number | null, orderLineItem: { orderLineItemId: string } }>, sellerAvailableActions: { respondByAction: { responseDueAt: string, respondAction:
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
             } | null, secondaryActions: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          > | null } | null, providedInformation: Array<{ submittedAt: string, submitter: PostPurchaseActorRole, submittedInformation: Array<
            | { __typename: 'OrderInquiryShipmentTracking', trackingNumber: string, shippingCarrier: { carrierCode: string, unsupportedCarrierName: string | null } }
            | { __typename: 'OrderInquirySignatureConfirmation', trackingNumber: string, signatureConfirmationProof: { documentId: string, documentName: string, filenameExtension: FilenameExtension, uploadedAt: string } }
          > }>, requestedInformation: Array<
          | { requestedAt: string, requester: PostPurchaseActorRole }
          | { requestedAt: string, requester: PostPurchaseActorRole }
        > | null }> | null, pagination: { nextCursor: string | null, previousCursor: string | null } }
   };

export type SellerOrderReturnsQueryVariables = Exact<{
  input: SellerOrderReturnsInput;
  scenario: ExchangeAmountScenario;
}>;


export type SellerOrderReturnsQuery = { sellerOrderReturns:
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnInvalidDateRangeError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnInvalidPageSizeError', errorCode: string, errorMessage: string, maxAllowedPageSize: number, minAllowedPageSize: number, requestedPageSize: number }
    | { __typename: 'ReturnInvalidSearchInputError', errorCode: string, errorMessage: string }
    | { __typename: 'SellerOrderReturns', orderReturns: Array<{ returnId: string, requester: PostPurchaseActorRole, requestedAt: string, closedAt: string | null, status:
          | { __typename: 'ReturnCancelled', code: string, displayText: string }
          | { __typename: 'ReturnClosed', code: string, displayText: string }
          | { __typename: 'ReturnDeclined', code: string, displayText: string }
          | { __typename: 'ReturnOpen', code: string, displayText: string }
          | { __typename: 'ReturnRequested', code: string, displayText: string }
        , returnLineItems: Array<{ returnLineItemId: string, requestedQuantity: number | null, returnNote: string | null, returnReason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          , orderLineItem: { orderLineItemId: string }, listingRestockTasks: Array<{ __typename: 'PostPurchaseListingRelistTask', relistStatus:
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
             | null, relistedListing: { __typename: 'ListingReference', listingId: string } | null }> | null }>, returnNegotiation: { latestReturnOffer: { status:
              | { __typename: 'ReturnOfferAccepted', code: string, displayText: string }
              | { __typename: 'ReturnOfferDeclined', code: string, displayText: string }
              | { __typename: 'ReturnOfferExpired', code: string, displayText: string }
              | { __typename: 'ReturnOfferPending', code: string, displayText: string }
            , proposedTerm: Array<{ __typename: 'KeepItemPartialRefundTerm', itemPriceRefundPercentage: number | null, itemShippingPriceWaived: boolean | null, refundAmount: { original: { value: string, currency: CurrencyAlpha3Code | null }, exchangeScenario:
                  | { __typename: 'ExchangeAmount', exchangeRate: string | null, exchangeAt: string | null, amount: { value: string, currency: CurrencyAlpha3Code | null } }
                  | { __typename: 'InvalidExchangeScenarioInputError', errorCode: string, errorMessage: string }
                 | null } }> } } | null }>, pagination: { nextCursor: string | null, previousCursor: string | null } }
   };

export type SellerReturnPreferenceQueryVariables = Exact<{
  input: SellerReturnPreferenceInput;
}>;


export type SellerReturnPreferenceQuery = { sellerReturnPreference:
    | { __typename: 'ReturnPreferenceNotFoundError', errorCode: string, errorMessage: string }
    | { __typename: 'SellerReturnPreferences', listingMarketplace: ListingMarketplace, rmaPreference: { preferenceStatus: ReturnPreferenceStatus } | null }
   };

export type SendOrderInquiryMessageMutationVariables = Exact<{
  input: SendOrderInquiryMessageInput;
}>;


export type SendOrderInquiryMessageMutation = { sendOrderInquiryMessage:
    | { __typename: 'OrderInquiryActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'OrderInquiryNotFoundError', errorCode: string, errorMessage: string, inquiryId: string }
    | { __typename: 'SendOrderInquiryMessageInputValidationError', errorCode: string, errorMessage: string, violations: Array<{ code: string, displayMessage: string }> }
    | { __typename: 'SendOrderInquiryMessageSuccess', orderInquiry: { __typename: 'ItemNotReceivedInquiry', inquiryId: string, createdAt: string, closedAt: string | null, initiator: PostPurchaseActorRole, responder: PostPurchaseActorRole, inquirers: Array<PostPurchaseActorRole>, status:
          | { __typename: 'OrderInquiryClosed', code: string, displayText: string }
          | { __typename: 'OrderInquiryOpen', code: string, displayText: string }
        , lineItems: Array<{ inquiryLineItemId: string, quantity: number | null, orderLineItem: { orderLineItemId: string } }>, sellerAvailableActions: { respondByAction: { responseDueAt: string, respondAction:
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
             } | null, secondaryActions: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          > | null } | null, requestedInformation: Array<
          | { __typename: 'ShipmentTrackingInformationRequested', requester: PostPurchaseActorRole, requestedAt: string }
          | { __typename: 'SignatureConfirmationRequested', requester: PostPurchaseActorRole, requestedAt: string }
        > | null, providedInformation: Array<{ submitter: PostPurchaseActorRole, submittedAt: string, submittedInformation: Array<
            | { __typename: 'OrderInquiryShipmentTracking', trackingNumber: string, shippingCarrier: { carrierCode: string, unsupportedCarrierName: string | null } }
            | { __typename: 'OrderInquirySignatureConfirmation', trackingNumber: string, signatureConfirmationProof: { documentId: string, filenameExtension: FilenameExtension, documentName: string, uploadedAt: string } }
          > }>, cases: Array<{ caseId: string, status:
            | { __typename: 'PostPurchaseCaseClosed', code: string, displayText: string }
            | { __typename: 'PostPurchaseCaseOnHold' }
            | { __typename: 'PostPurchaseCaseOpen', code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }> | null, refunds: Array<{ refundId: string }> | null } }
   };

export type SendReturnMessageMutationVariables = Exact<{
  input: SendReturnMessageInput;
}>;


export type SendReturnMessageMutation = { sendReturnMessage:
    | { __typename: 'OrderReturn', returnId: string, closedAt: string | null, requester: PostPurchaseActorRole, requestedAt: string, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
    | { __typename: 'SendReturnMessageInputValidationError', errorCode: string, errorMessage: string, violations: Array<{ __typename: 'ReturnNoteViolation', code: string, displayMessage: string, exceededLength: boolean, constraint: { characterLimit: { minLength: number, maxLength: number } } }> }
   };

export type SubmitOrderInquiryReferralMutationVariables = Exact<{
  input: SubmitOrderInquiryReferralInput;
}>;


export type SubmitOrderInquiryReferralMutation = { submitOrderInquiryReferral:
    | { __typename: 'OrderInquiryActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'OrderInquiryNotFoundError', inquiryId: string, errorCode: string, errorMessage: string }
    | { __typename: 'SubmitOrderInquiryReferralInputValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'SubmitOrderInquiryReferralSuccess', orderInquiry: { __typename: 'ItemNotReceivedInquiry', inquiryId: string, createdAt: string, closedAt: string | null, initiator: PostPurchaseActorRole, responder: PostPurchaseActorRole, inquirers: Array<PostPurchaseActorRole>, status:
          | { __typename: 'OrderInquiryClosed', code: string, displayText: string }
          | { __typename: 'OrderInquiryOpen', code: string, displayText: string }
        , lineItems: Array<{ inquiryLineItemId: string, quantity: number | null, orderLineItem: { orderLineItemId: string } }>, sellerAvailableActions: { respondByAction: { responseDueAt: string, respondAction:
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
             } | null, secondaryActions: Array<
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
          > | null } | null, cases: Array<{ caseId: string, initiator: PostPurchaseActorRole, status:
            | { __typename: 'PostPurchaseCaseClosed', code: string, displayText: string }
            | { __typename: 'PostPurchaseCaseOnHold' }
            | { __typename: 'PostPurchaseCaseOpen', code: string, displayText: string }
          , reason:
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
            | { code: string, displayText: string }
           }> | null, refunds: Array<{ refundId: string }> | null, providedInformation: Array<{ submittedAt: string, submitter: PostPurchaseActorRole, submittedInformation: Array<
            | { __typename: 'OrderInquiryShipmentTracking', trackingNumber: string, shippingCarrier: { carrierCode: string, unsupportedCarrierName: string | null } }
            | { __typename: 'OrderInquirySignatureConfirmation', trackingNumber: string, signatureConfirmationProof: { documentId: string, documentName: string, filenameExtension: FilenameExtension, uploadedAt: string } }
          > }>, requestedInformation: Array<
          | { requestedAt: string, requester: PostPurchaseActorRole }
          | { requestedAt: string, requester: PostPurchaseActorRole }
        > | null } }
   };

export type SubmitReturnReferralMutationVariables = Exact<{
  input: SubmitReturnReferralInput;
}>;


export type SubmitReturnReferralMutation = { submitReturnReferral:
    | { __typename: 'OrderReturn', returnId: string, closedAt: string | null, status:
        | { __typename: 'ReturnCancelled', code: string, displayText: string }
        | { __typename: 'ReturnClosed', code: string, displayText: string }
        | { __typename: 'ReturnDeclined', code: string, displayText: string }
        | { __typename: 'ReturnOpen', code: string, displayText: string }
        | { __typename: 'ReturnRequested', code: string, displayText: string }
       }
    | { __typename: 'ReturnActionNotPermittedError', errorCode: string, errorMessage: string, availableActions: Array<
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      > | null }
    | { __typename: 'ReturnNotFoundError', errorCode: string, errorMessage: string, requestedReturnId: string }
    | { __typename: 'SubmitReturnReferralInputValidationError', errorCode: string, errorMessage: string, violations: Array<{ __typename: 'ReturnReferralReasonViolation', code: string, displayMessage: string, invalidReferralReason: boolean, constraint: { validReferralReasons: Array<
            | { __typename: 'DamagedItemReturned', code: string, displayText: string }
            | { __typename: 'NoRefundForReturnShipping', code: string, displayText: string }
            | { __typename: 'OtherReferralReason', code: string, displayText: string }
            | { __typename: 'ReceivedEmptyBox', code: string, displayText: string }
            | { __typename: 'RefundNotReceived', code: string, displayText: string }
            | { __typename: 'RefundedBuyer' }
            | { __typename: 'ReplacementSent' }
            | { __typename: 'ReturnNotReceived', code: string, displayText: string }
            | { __typename: 'ReturnedWrongItem', code: string, displayText: string }
            | { __typename: 'UnableToReachAgreement', code: string, displayText: string }
            | { __typename: 'UnresponsiveTradingPartner', code: string, displayText: string }
          > } }> }
   };

export type UpdateSellerReturnResponseRuleConditionMutationVariables = Exact<{
  input: UpdateSellerReturnResponseRuleConditionInput;
}>;


export type UpdateSellerReturnResponseRuleConditionMutation = { updateSellerReturnResponseRuleCondition:
    | { __typename: 'ReturnResponseRule', ruleId: string, name: string, priority: number, responseStrategy:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , status:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
          | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ categoryId: string }> }
          | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
          | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
          | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
            > }
          | { __typename: 'ReturnRefundRangeCondition', minRefundAmount: { value: string, currency: CurrencyAlpha3Code | null }, maxRefundAmount: { value: string, currency: CurrencyAlpha3Code | null } | null }
          | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
        > } }
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleInvalidConditionsError', errorCode: string, errorMessage: string, ruleConditionViolation: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'ReturnRuleMissingConditionError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleNameError', errorCode: string, errorMessage: string, containsInvalidCharacters: boolean, duplicateRuleName: boolean, nameConstraint: { allowedPattern: string, characterLimit: { minLength: number, maxLength: number } } }
    | { __typename: 'ReturnRuleNotFoundError', errorCode: string, errorMessage: string, requestedRuleId: string }
   };

export type UpdateSellerReturnResponseRulesPrioritiesMutationVariables = Exact<{
  input: UpdateSellerReturnResponseRulesPrioritiesInput;
}>;


export type UpdateSellerReturnResponseRulesPrioritiesMutation = { updateSellerReturnResponseRulesPriorities:
    | { __typename: 'ReturnRuleDuplicateRuleIdsError', errorCode: string, errorMessage: string, duplicateRuleIds: Array<string> }
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleInvalidRuleIdsError', errorCode: string, errorMessage: string, invalidRuleIds: Array<string> }
    | { __typename: 'ReturnRuleMissingRuleIdsError', errorCode: string, errorMessage: string, missingRuleIds: Array<string> }
    | { __typename: 'UpdateSellerReturnResponseRulesPrioritiesSuccess', returnResponseRules: Array<{ ruleId: string, name: string, priority: number, status:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
        , responseStrategy:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
        , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
            | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ categoryId: string }> }
            | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
            | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
            | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
                | { code: string, displayText: string }
              > }
            | { __typename: 'ReturnRefundRangeCondition', maxRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, minRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } }
            | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
          > } }> }
   };

export type UpdateSellerReturnRuleStatusMutationVariables = Exact<{
  input: UpdateSellerReturnRuleStatusInput;
}>;


export type UpdateSellerReturnRuleStatusMutation = { updateSellerReturnRuleStatus:
    | { __typename: 'ReturnResponseRule', ruleId: string, name: string, priority: number, status:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , responseStrategy:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
          | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ id: string }> }
          | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
          | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
          | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
            > }
          | { __typename: 'ReturnRefundRangeCondition', maxRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, minRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } }
          | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
        > } }
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleNotFoundError', errorCode: string, errorMessage: string, requestedRuleId: string }
    | { __typename: 'ReturnRuleStatusUpdateBlockedError', errorCode: string, errorMessage: string, requestedRuleId: string }
    | { __typename: 'ReturnToAddressRule', ruleId: string, name: string, priority: number, status:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , addressRoutingStrategy:
        | { __typename: 'ReturnToNearestSellerAddressStrategy', code: string, displayText: string }
        | { __typename: 'ReturnToOriginalShipFromAddressStrategy', code: string, displayText: string }
        | { __typename: 'ReturnToSpecificAddressStrategy', code: string, displayText: string, returnAddress: { addressId: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, stateOrProvince: string | null, postalCode: string | null, countryCode: CountryAlpha2Code | null } }
      , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
          | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ categoryId: string }> }
          | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
          | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
          | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
            > }
          | { __typename: 'ReturnRefundRangeCondition', maxRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, minRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } }
          | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
        > } }
   };

export type UpdateSellerReturnToAddressRuleConditionMutationVariables = Exact<{
  input: UpdateSellerReturnToAddressRuleConditionInput;
}>;


export type UpdateSellerReturnToAddressRuleConditionMutation = { updateSellerReturnToAddressRuleCondition:
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleInvalidConditionsError', errorCode: string, errorMessage: string, ruleConditionViolation: Array<
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
        | { code: string, displayMessage: string }
      > }
    | { __typename: 'ReturnRuleMissingConditionError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleNameError', errorCode: string, errorMessage: string, containsInvalidCharacters: boolean, duplicateRuleName: boolean, nameConstraint: { allowedPattern: string, characterLimit: { maxLength: number, minLength: number } } }
    | { __typename: 'ReturnRuleNotFoundError', errorCode: string, errorMessage: string, requestedRuleId: string }
    | { __typename: 'ReturnToAddressRequiredError', errorCode: string, errorMessage: string, addressRoutingStrategy:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
        | { code: string, displayText: string }
       }
    | { __typename: 'ReturnToAddressRule', ruleId: string, name: string, priority: number, status:
        | { code: string, displayText: string }
        | { code: string, displayText: string }
      , addressRoutingStrategy:
        | { __typename: 'ReturnToNearestSellerAddressStrategy', code: string, displayText: string }
        | { __typename: 'ReturnToOriginalShipFromAddressStrategy', code: string, displayText: string }
        | { __typename: 'ReturnToSpecificAddressStrategy', code: string, displayText: string, returnAddress: { addressLine1: string | null, city: string | null, stateOrProvince: string | null, postalCode: string | null, countryCode: CountryAlpha2Code | null } }
      , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
          | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ categoryId: string }> }
          | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
          | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
          | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
              | { code: string, displayText: string }
            > }
          | { __typename: 'ReturnRefundRangeCondition', minRefundAmount: { value: string, currency: CurrencyAlpha3Code | null }, maxRefundAmount: { value: string, currency: CurrencyAlpha3Code | null } | null }
          | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
        > } }
   };

export type UpdateSellerReturnToAddressRulesPrioritiesMutationVariables = Exact<{
  input: UpdateSellerReturnToAddressRulesPrioritiesInput;
}>;


export type UpdateSellerReturnToAddressRulesPrioritiesMutation = { updateSellerReturnToAddressRulesPriorities:
    | { __typename: 'ReturnRuleDuplicateRuleIdsError', errorCode: string, errorMessage: string, duplicateRuleIds: Array<string> }
    | { __typename: 'ReturnRuleFeatureNotEnabledError', errorCode: string, errorMessage: string }
    | { __typename: 'ReturnRuleInvalidRuleIdsError', errorCode: string, errorMessage: string, invalidRuleIds: Array<string> }
    | { __typename: 'ReturnRuleMissingRuleIdsError', errorCode: string, errorMessage: string, missingRuleIds: Array<string> }
    | { __typename: 'UpdateSellerReturnToAddressRulesPrioritiesSuccess', returnToAddressRules: Array<{ ruleId: string, name: string, priority: number, status:
          | { code: string, displayText: string }
          | { code: string, displayText: string }
        , addressRoutingStrategy:
          | { __typename: 'ReturnToNearestSellerAddressStrategy', code: string, displayText: string }
          | { __typename: 'ReturnToOriginalShipFromAddressStrategy', code: string, displayText: string }
          | { __typename: 'ReturnToSpecificAddressStrategy', code: string, displayText: string, returnAddress: { addressId: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, stateOrProvince: string | null, postalCode: string | null, countryCode: CountryAlpha2Code | null } }
        , conditionSet: { operator: ReturnRuleLogicalOperator, conditions: Array<
            | { __typename: 'ReturnItemCategoryCondition', categories: Array<{ categoryId: string }> }
            | { __typename: 'ReturnItemLocationCountryCondition', itemLocationCountries: Array<CountryAlpha2Code> }
            | { __typename: 'ReturnListingGroupCondition', returnRuleListingGroupId: string }
            | { __typename: 'ReturnReasonCondition', returnReasonList: Array<
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
                | { displayText: string, code: string }
              > }
            | { __typename: 'ReturnRefundRangeCondition', maxRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, minRefundAmount: { currency: CurrencyAlpha3Code | null, value: string } }
            | { __typename: 'ReturnShipmentOriginCountryCondition', returnShipmentOriginCountries: Array<CountryAlpha2Code> }
          > } }> }
   };

export type UpdateSellerRmaPreferenceMutationVariables = Exact<{
  input: UpdateSellerRmaPreferenceInput;
}>;


export type UpdateSellerRmaPreferenceMutation = { updateSellerRmaPreference:
    | { __typename: 'ReturnPreferenceNotFoundError', errorCode: string, errorMessage: string }
    | { __typename: 'SellerReturnPreferences', listingMarketplace: ListingMarketplace, rmaPreference: { preferenceStatus: ReturnPreferenceStatus } | null }
   };


export const AppendSellerReturnResponseRuleDocument = gql`
    mutation AppendSellerReturnResponseRule($input: AppendSellerReturnResponseRuleInput!) {
  appendSellerReturnResponseRule(input: $input) {
    __typename
    ... on ReturnResponseRule {
      ruleId
      name
      priority
      status {
        code
        displayText
      }
      responseStrategy {
        code
        displayText
      }
      conditionSet {
        operator
        conditions {
          __typename
          ... on ReturnRefundRangeCondition {
            minRefundAmount {
              currency
              value
            }
            maxRefundAmount {
              currency
              value
            }
          }
          ... on ReturnReasonCondition {
            returnReasonList {
              code
              displayText
            }
          }
          ... on ReturnShipmentOriginCountryCondition {
            returnShipmentOriginCountries
          }
          ... on ReturnItemCategoryCondition {
            categories {
              categoryId
            }
          }
          ... on ReturnItemLocationCountryCondition {
            itemLocationCountries
          }
          ... on ReturnListingGroupCondition {
            returnRuleListingGroupId
          }
        }
      }
    }
    ... on ReturnRuleLimitExceededError {
      errorCode
      errorMessage
      maxAllowed
    }
    ... on ReturnRuleInvalidConditionsError {
      errorCode
      errorMessage
      ruleConditionViolation {
        code
        displayMessage
      }
    }
    ... on ReturnRuleNameError {
      errorCode
      errorMessage
      containsInvalidCharacters
      duplicateRuleName
      nameConstraint {
        characterLimit {
          minLength
          maxLength
        }
        allowedPattern
      }
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorMessage
      errorCode
    }
    ... on ReturnRuleMissingConditionError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const AppendSellerReturnToAddressRuleDocument = gql`
    mutation AppendSellerReturnToAddressRule($input: AppendSellerReturnToAddressRuleInput!) {
  appendSellerReturnToAddressRule(input: $input) {
    __typename
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
    ... on ReturnRuleInvalidConditionsError {
      errorCode
      errorMessage
      ruleConditionViolation {
        code
        displayMessage
      }
    }
    ... on ReturnRuleLimitExceededError {
      errorCode
      errorMessage
      maxAllowed
    }
    ... on ReturnRuleMissingConditionError {
      errorCode
      errorMessage
    }
    ... on ReturnRuleNameError {
      containsInvalidCharacters
      duplicateRuleName
      errorCode
      errorMessage
      nameConstraint {
        allowedPattern
        characterLimit {
          maxLength
          minLength
        }
      }
    }
    ... on ReturnToAddressRequiredError {
      errorCode
      addressRoutingStrategy {
        displayText
        code
      }
      errorMessage
    }
    ... on ReturnToAddressRule {
      addressRoutingStrategy {
        code
        displayText
      }
      conditionSet {
        conditions {
          __typename
          ... on ReturnItemCategoryCondition {
            categories {
              id
            }
          }
          ... on ReturnItemLocationCountryCondition {
            itemLocationCountries
          }
          ... on ReturnListingGroupCondition {
            returnRuleListingGroupId
          }
          ... on ReturnReasonCondition {
            returnReasonList {
              code
              displayText
            }
          }
          ... on ReturnRefundRangeCondition {
            maxRefundAmount {
              currency
              value
            }
            minRefundAmount {
              currency
              value
            }
          }
          ... on ReturnShipmentOriginCountryCondition {
            returnShipmentOriginCountries
          }
        }
        operator
      }
      name
      priority
      ruleId
      status {
        code
        displayText
      }
    }
    ... on ReturnToAddressValidationError {
      errorCode
      errorMessage
      invalidAddressId
    }
  }
}
    `;
export const ApproveContractCancellationDocument = gql`
    mutation ApproveContractCancellation($input: ApproveContractCancellationInput!) {
  approveContractCancellation(input: $input) {
    __typename
    ... on ApproveContractCancellationSuccess {
      contractCancellation {
        cancellationId
        status {
          code
          displayText
        }
        closedAt
        requestedAt
        reason {
          code
          displayText
        }
        refunds {
          refundId
        }
        requester
        requesterNote
      }
    }
    ... on ContractCancellationActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on ContractCancellationNotFoundError {
      errorCode
      errorMessage
      requestedContractCancellationId
    }
    ... on RefundAuthorizationFailedError {
      errorCode
      errorMessage
    }
    ... on RefundBlockedByPaymentDisputeError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentDeclinedError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInsufficientFundsError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInvalidError {
      errorCode
      errorMessage
    }
    ... on RefundProcessingError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const ApproveReturnDocument = gql`
    mutation ApproveReturn($input: ApproveReturnInput!) {
  approveReturn(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        __typename
        code
        displayText
        ... on SendMessageReturnAction {
          code
          displayText
        }
        ... on ApproveReturnAction {
          code
          displayText
        }
        ... on DeclineReturnAction {
          code
          displayText
        }
        ... on ProcessReturnRefundAction {
          code
          displayText
        }
        ... on NegotiateOnReturnAction {
          code
          displayText
        }
        ... on ProvideShipmentInfoReturnAction {
          code
          displayText
        }
        ... on ProvideRmaNumberReturnAction {
          code
          displayText
        }
        ... on RecordReturnReceivedAction {
          code
          displayText
        }
        ... on ReturnReferralAction {
          code
          displayText
          referralReasons {
            __typename
            ... on UnresponsiveTradingPartner {
              code
              displayText
            }
            ... on UnableToReachAgreement {
              code
              displayText
            }
            ... on RefundNotReceived {
              code
              displayText
            }
            ... on NoRefundForReturnShipping {
              code
              displayText
            }
            ... on ReturnedWrongItem {
              code
              displayText
            }
            ... on ReturnNotReceived {
              code
              displayText
            }
            ... on ReceivedEmptyBox {
              code
              displayText
            }
            ... on DamagedItemReturned {
              code
              displayText
            }
            ... on OtherReferralReason {
              code
              displayText
            }
          }
        }
      }
    }
    ... on ApproveReturnInputValidationError {
      errorCode
      errorMessage
      violations {
        code
        displayMessage
      }
    }
  }
}
    `;
export const AttachReturnShipmentLabelDocument = gql`
    mutation AttachReturnShipmentLabel($input: AttachReturnShipmentLabelInput!) {
  attachReturnShipmentLabel(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on ReturnShipmentLabelNotFoundError {
      errorCode
      errorMessage
      requestedDocumentId
    }
    ... on MultipleReturnLabelsNotSupportedError {
      errorCode
      errorMessage
    }
    ... on ReturnShippingLabelRequiredError {
      errorCode
      errorMessage
    }
    ... on AttachReturnShipmentLabelInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ReturnTrackingNumberViolation {
          code
          displayMessage
          containsInvalidCharacters
          exceededLength
          duplicateTrackingNumber
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
        }
        ... on ReturnShippingCarrierNameViolation {
          code
          displayMessage
          containsInvalidCharacters
          exceededLength
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
        }
      }
    }
  }
}
    `;
export const BulkUpdateItemCommitmentTagsDocument = gql`
    mutation BulkUpdateItemCommitmentTags($input: BulkUpdateItemCommitmentTagsInput!) {
  bulkUpdateItemCommitmentTags(input: $input) {
    __typename
    ... on BulkUpdateItemCommitmentTagsSuccess {
      updatedItemCommitments {
        itemCommitmentId
      }
    }
    ... on BulkUpdateItemCommitmentTagsPartialFailure {
      errorCode
      errorMessage
      updatedItemCommitments {
        itemCommitmentId
      }
      failures {
        inputItemCommitmentId
        errorCode
        displayMessage
        retryable
      }
    }
    ... on BulkUpdateItemCommitmentTagsCompleteFailure {
      errorCode
      errorMessage
      failures {
        inputItemCommitmentId
        errorCode
        displayMessage
        retryable
      }
    }
  }
}
    `;
export const BulkUpdateOrderTagsDocument = gql`
    mutation BulkUpdateOrderTags($input: BulkUpdateOrderTagsInput!) {
  bulkUpdateOrderTags(input: $input) {
    __typename
    ... on BulkUpdateOrderTagsCompleteFailure {
      errorCode
      errorMessage
      failures {
        displayMessage
        errorCode
        inputOrderId
        retryable
      }
    }
    ... on BulkUpdateOrderTagsPartialFailure {
      errorCode
      errorMessage
      failures {
        displayMessage
        errorCode
        inputOrderId
        retryable
      }
      updatedOrders {
        orderId
        orderTags {
          tags
          sellerAcknowledged
        }
      }
    }
    ... on BulkUpdateOrderTagsSuccess {
      updatedOrders {
        orderId
        orderTags {
          sellerAcknowledged
          tags
        }
      }
    }
  }
}
    `;
export const BulkUpdatePurchaseQuotesDocument = gql`
    mutation BulkUpdatePurchaseQuotes($input: BulkUpdatePurchaseQuotesInput!) {
  bulkUpdatePurchaseQuotes(input: $input) {
    __typename
    ... on BulkUpdatePurchaseQuotesSuccess {
      updatedPurchaseQuotes {
        purchaseQuoteId
      }
    }
    ... on BulkUpdatePurchaseQuotesPartialFailure {
      errorCode
      errorMessage
      updatedPurchaseQuotes {
        purchaseQuoteId
      }
      failures {
        inputPurchaseQuoteId
        errorCode
        displayMessage
        retryable
      }
    }
    ... on BulkUpdatePurchaseQuotesCompleteFailure {
      errorCode
      errorMessage
      failures {
        inputPurchaseQuoteId
        errorCode
        displayMessage
        retryable
      }
    }
  }
}
    `;
export const CommitToPurchaseDocument = gql`
    mutation CommitToPurchase($input: CommitToPurchaseInput!) {
  commitToPurchase(input: $input) {
    __typename
    ... on CommitToPurchaseBusinessRulesViolated {
      errorCode
      errorMessage
      violations {
        ruleDescription
      }
    }
    ... on CommitToPurchaseSuccess {
      commitment {
        itemCommitmentId
      }
    }
    ... on ReferenceArgumentsNotFound {
      argumentNames
      errorCode
      errorMessage
    }
  }
}
    `;
export const ContractCancellationDocument = gql`
    query ContractCancellation($input: ContractCancellationInput!) {
  contractCancellation(input: $input) {
    __typename
    ... on ContractCancellationNotFoundError {
      errorCode
      errorMessage
      requestedContractCancellationId
    }
    ... on ContractCancellationSuccess {
      contractCancellation {
        cancellationId
        closedAt
        reason {
          code
          displayText
        }
        refunds {
          refundId
        }
        requestedAt
        requester
        requesterNote
        status {
          code
          displayText
        }
      }
    }
  }
}
    `;
export const CreateItemCommitmentCancellationDocument = gql`
    mutation CreateItemCommitmentCancellation($input: CreateItemCommitmentCancellationInput!) {
  createItemCommitmentCancellation(input: $input) {
    __typename
    ... on CreateItemCommitmentCancellationSuccess {
      itemCommitmentCancellation {
        cancellationId
        status {
          code
          displayText
        }
        closedAt
      }
    }
    ... on ItemCommitmentCancellationEligibilityError {
      errorCode
      errorMessage
      ineligibilityReasons {
        __typename
        code
        displayMessage
        itemCommitmentId
        ... on ItemCommitmentCancellationReasonNotAllowed {
          availableReasons {
            code
            displayText
          }
        }
      }
    }
    ... on ItemCommitmentNotFoundError {
      errorCode
      errorMessage
      itemCommitmentId
    }
  }
}
    `;
export const CreateOrderCancellationDocument = gql`
    mutation CreateOrderCancellation($input: CreateOrderCancellationInput!) {
  createOrderCancellation(input: $input) {
    __typename
    ... on CreateOrderCancellationSuccess {
      orderCancellation {
        cancellationId
        status {
          code
          displayText
        }
      }
    }
    ... on OrderCancellationEligibilityError {
      errorCode
      errorMessage
      ineligibilityReasons {
        __typename
        code
        displayMessage
        orderId
        ... on OrderCancellationReasonNotAllowed {
          availableReasons {
            code
            displayText
          }
        }
      }
    }
    ... on OrderLineItemCancellationEligibilityError {
      errorCode
      errorMessage
      ineligibilityReasons {
        code
        displayMessage
        orderLineItemIds
      }
    }
    ... on OrderNotFoundError {
      errorCode
      errorMessage
      orderId
    }
    ... on RefundAuthorizationFailedError {
      errorCode
      errorMessage
    }
    ... on RefundBlockedByPaymentDisputeError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentDeclinedError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInsufficientFundsError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInvalidError {
      errorCode
      errorMessage
    }
    ... on RefundProcessingError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const CreatePurchaseQuoteDocument = gql`
    mutation CreatePurchaseQuote($input: CreatePurchaseQuoteInput!) {
  createPurchaseQuote(input: $input) {
    __typename
    ... on CreatePurchaseQuoteSuccess {
      purchaseQuote {
        purchaseQuoteId
      }
    }
    ... on CreatePurchaseQuoteBusinessError {
      errorCode
      errorMessage
      retryable
    }
  }
}
    `;
export const CreatePurchaseQuoteCancellationDocument = gql`
    mutation CreatePurchaseQuoteCancellation($input: CreatePurchaseQuoteCancellationInput!) {
  createPurchaseQuoteCancellation(input: $input) {
    __typename
    ... on CreatePurchaseQuoteCancellationSuccess {
      purchaseQuoteCancellation {
        cancellationId
        status {
          code
          displayText
        }
      }
    }
    ... on PurchaseQuoteCancellationEligibilityError {
      errorCode
      errorMessage
      ineligibilityReasons {
        __typename
        code
        displayMessage
        purchaseQuoteId
        ... on PurchaseQuoteCancellationReasonNotAllowed {
          availableReasons {
            code
            displayText
          }
        }
      }
    }
    ... on PurchaseQuoteNotFoundError {
      errorCode
      errorMessage
      purchaseQuoteId
    }
  }
}
    `;
export const DeclineContractCancellationDocument = gql`
    mutation DeclineContractCancellation($input: DeclineContractCancellationInput!) {
  declineContractCancellation(input: $input) {
    __typename
    ... on DeclineContractCancellationSuccess {
      contractCancellation {
        cancellationId
        status {
          code
          displayText
        }
        closedAt
        reason {
          code
          displayText
        }
        refunds {
          refundId
        }
        requestedAt
        requester
        requesterNote
      }
    }
    ... on ContractCancellationActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on ContractCancellationNotFoundError {
      errorCode
      errorMessage
      requestedContractCancellationId
    }
    ... on DeclineCancellationInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on CancellationTrackingNumberViolation {
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
          exceededLength
          containsInvalidCharacters
        }
        ... on CancellationShippingCarrierCodeViolation {
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
          exceededLength
          containsInvalidCharacters
        }
        ... on CancellationShippedDateViolation {
          constraint {
            fromDate
            toDate
          }
        }
      }
    }
  }
}
    `;
export const DeclineReturnDocument = gql`
    mutation DeclineReturn($input: DeclineReturnInput!) {
  declineReturn(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        __typename
        code
        displayText
        ... on SendMessageReturnAction {
          code
          displayText
        }
        ... on ApproveReturnAction {
          code
          displayText
        }
        ... on DeclineReturnAction {
          code
          displayText
        }
        ... on ProcessReturnRefundAction {
          code
          displayText
        }
        ... on NegotiateOnReturnAction {
          code
          displayText
        }
        ... on ProvideShipmentInfoReturnAction {
          code
          displayText
        }
        ... on ProvideRmaNumberReturnAction {
          code
          displayText
        }
        ... on RecordReturnReceivedAction {
          code
          displayText
        }
        ... on ReturnReferralAction {
          code
          displayText
          referralReasons {
            __typename
            ... on UnresponsiveTradingPartner {
              code
              displayText
            }
            ... on UnableToReachAgreement {
              code
              displayText
            }
            ... on RefundNotReceived {
              code
              displayText
            }
            ... on NoRefundForReturnShipping {
              code
              displayText
            }
            ... on ReturnedWrongItem {
              code
              displayText
            }
            ... on ReturnNotReceived {
              code
              displayText
            }
            ... on ReceivedEmptyBox {
              code
              displayText
            }
            ... on DamagedItemReturned {
              code
              displayText
            }
            ... on OtherReferralReason {
              code
              displayText
            }
          }
        }
      }
    }
    ... on DeclineReturnInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ReturnNoteViolation {
          code
          displayMessage
          exceededLength
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
        }
      }
    }
  }
}
    `;
export const DeleteSellerReturnRuleDocument = gql`
    mutation DeleteSellerReturnRule($input: DeleteSellerReturnRuleInput!) {
  deleteSellerReturnRule(input: $input) {
    __typename
    ... on DeleteSellerReturnRuleSuccess {
      ruleId
      name
    }
    ... on ReturnRuleNotFoundError {
      errorCode
      errorMessage
      requestedRuleId
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const ItemCommitmentsDocument = gql`
    query ItemCommitments($input: ItemCommitmentsInput!) {
  itemCommitments {
    buyerItemCommitments(input: $input) {
      itemCommitments {
        itemCommitmentId
        createdAt
        updatedAt
        committedMarketplace
        state {
          __typename
          ... on ItemCommitmentActive {
            label
          }
          ... on ItemCommitmentCancelled {
            label
            cancelledAt
            reason
          }
          ... on ItemCommitmentLocked {
            label
          }
          ... on ItemCommitmentCompleted {
            label
          }
          ... on ItemCommitmentAbandoned {
            label
          }
        }
        cancellation {
          cancellationId
          lineItems {
            cancellationLineItemId
            cancelledQuantity
            requestedQuantity
          }
        }
        refunds {
          refundId
        }
        buyer {
          userId
        }
        seller {
          userId
        }
        totals {
          committedTotal {
            original {
              value
              currency
            }
          }
        }
        lineItem {
          quantity
          item {
            itemId
          }
          purchaseFlow {
            __typename
            ... on PurchaseFlowBuyItNow {
              label
            }
            ... on PurchaseFlowAuction {
              label
            }
            ... on PurchaseFlowCommitToBuy {
              label
            }
            ... on PurchaseFlowSellerInitiatedOffer {
              label
            }
            ... on PurchaseFlowBestOffer {
              label
            }
            ... on PurchaseFlowRequestTotal {
              label
            }
          }
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
  }
}
    `;
export const ItemCommitmentsByIdsDocument = gql`
    query ItemCommitmentsByIds($input: ItemCommitmentsByIdsInput!) {
  itemCommitmentsByIds(input: $input) {
    __typename
    ... on ItemCommitmentsByIdsSuccess {
      itemCommitments {
        itemCommitmentId
        createdAt
        updatedAt
        state {
          __typename
          ... on ItemCommitmentActive {
            label
            fundingState {
              __typename
              ... on PaymentsNotStarted {
                label
              }
              ... on PaymentsInProgress {
                label
              }
              ... on PaymentsCompleted {
                label
              }
              ... on PaymentsFailure {
                label
              }
            }
            fulfillmentState {
              __typename
              ... on FulfillmentNotStarted {
                label
              }
              ... on FulfillmentInProgress {
                label
                startedAt
              }
              ... on FulfillmentCompleted {
                label
                completedAt
              }
            }
            cancelState {
              __typename
              ... on ContractCancelRequested {
                label
                requestedAt
              }
              ... on ContractCancelRejected {
                label
                rejectedAt
                reason
              }
              ... on ContractCancelPending {
                label
                startedAt
              }
              ... on ContractCancelCompleted {
                label
                completedAt
                refundOutcome
              }
            }
            returnState {
              __typename
              ... on ItemCommitmentReturnRequested {
                label
              }
              ... on ItemCommitmentReturnClosed {
                label
              }
            }
          }
          ... on ItemCommitmentCancelled {
            label
            cancelledAt
            reason
            cancelState {
              __typename
              ... on ContractCancelRequested {
                label
                requestedAt
              }
              ... on ContractCancelRejected {
                label
                rejectedAt
                reason
              }
              ... on ContractCancelPending {
                label
                startedAt
              }
              ... on ContractCancelCompleted {
                label
                completedAt
                refundOutcome
              }
            }
          }
          ... on ItemCommitmentLocked {
            label
          }
          ... on ItemCommitmentCompleted {
            label
          }
          ... on ItemCommitmentAbandoned {
            label
          }
        }
      }
    }
    ... on ItemCommitmentsByIdsPartialFailure {
      itemCommitments {
        itemCommitmentId
        createdAt
        updatedAt
      }
      failures {
        errorCode
        displayMessage
        inputItemCommitmentId
        retryable
      }
      errorCode
      errorMessage
    }
    ... on ItemCommitmentsByIdsCompleteFailure {
      failures {
        errorCode
        displayMessage
        inputItemCommitmentId
        retryable
      }
      errorCode
      errorMessage
    }
  }
}
    `;
export const MarkItemCommitmentsPaidDocument = gql`
    mutation MarkItemCommitmentsPaid($input: MarkItemCommitmentsPaidInput!) {
  markItemCommitmentsPaid(input: $input) {
    __typename
    ... on MarkItemCommitmentsPaidSuccess {
      markPaidItemCommitments {
        itemCommitmentId
      }
    }
    ... on MarkItemCommitmentsPaidPartialFailure {
      errorCode
      errorMessage
      markPaidItemCommitments {
        itemCommitmentId
      }
      failures {
        inputItemCommitmentId
        errorCode
        displayMessage
        retryable
      }
    }
    ... on MarkItemCommitmentsPaidCompleteFailure {
      errorCode
      errorMessage
      failures {
        inputItemCommitmentId
        errorCode
        displayMessage
        retryable
      }
    }
  }
}
    `;
export const MarkOrdersPaidDocument = gql`
    mutation MarkOrdersPaid($input: MarkOrdersPaidInput!) {
  markOrdersPaid(input: $input) {
    __typename
    ... on MarkOrdersPaidSuccess {
      markPaidOrders {
        orderId
        placedAt
        updatedAt
        logistics {
          fulfillmentPlan {
            planType
            logisticsPlanSteps {
              methodName {
                id
                displayName
              }
            }
          }
        }
        orderState {
          __typename
          ... on OrderAbandoned {
            label
            abandonedAt
            reason
          }
          ... on OrderCancelled {
            label
            cancelledAt
            reason
          }
          ... on OrderConfirmed {
            label
            fundingState {
              __typename
              ... on PaymentsCompleted {
                label
              }
              ... on PaymentsFailure {
                label
              }
              ... on PaymentsInProgress {
                label
              }
              ... on PaymentsNotStarted {
                label
              }
            }
            confirmedAt
          }
          ... on OrderPlaced {
            label
          }
        }
      }
    }
    ... on MarkOrdersPaidPartialFailure {
      errorCode
      errorMessage
      markPaidOrders {
        orderId
        placedAt
        updatedAt
        logistics {
          fulfillmentPlan {
            planType
            logisticsPlanSteps {
              methodName {
                id
                displayName
              }
            }
          }
        }
        orderState {
          __typename
          ... on OrderAbandoned {
            label
            abandonedAt
            reason
          }
          ... on OrderCancelled {
            label
            cancelledAt
            reason
          }
          ... on OrderConfirmed {
            label
            fundingState {
              __typename
              ... on PaymentsCompleted {
                label
              }
              ... on PaymentsFailure {
                label
              }
              ... on PaymentsInProgress {
                label
              }
              ... on PaymentsNotStarted {
                label
              }
            }
            confirmedAt
          }
          ... on OrderPlaced {
            label
          }
        }
      }
      failures {
        errorCode
        displayMessage
        inputOrderId
        retryable
      }
    }
    ... on MarkOrdersPaidCompleteFailure {
      failures {
        errorCode
        displayMessage
        inputOrderId
        retryable
      }
      errorCode
      errorMessage
    }
  }
}
    `;
export const OrderInquiryDocument = gql`
    query OrderInquiry($input: OrderInquiryInput!) {
  orderInquiry(input: $input) {
    __typename
    ... on OrderInquirySuccess {
      orderInquiry {
        __typename
        closedAt
        createdAt
        initiator
        inquiryId
        responder
        status {
          code
          displayText
        }
        providedInformation {
          submittedAt
          submittedInformation {
            __typename
            ... on OrderInquiryShipmentTracking {
              shippingCarrier {
                carrierCode
                unsupportedCarrierName
              }
              trackingNumber
            }
            ... on OrderInquirySignatureConfirmation {
              signatureConfirmationProof {
                documentId
                documentName
                filenameExtension
                uploadedAt
              }
              trackingNumber
            }
          }
          submitter
        }
        requestedInformation {
          requestedAt
          requester
        }
        ... on ItemNotReceivedInquiry {
          inquiryId
          status {
            __typename
            ... on OrderInquiryOpen {
              code
              displayText
            }
            ... on OrderInquiryClosed {
              code
              displayText
            }
          }
          createdAt
          closedAt
          initiator
          responder
          inquirers
          lineItems {
            inquiryLineItemId
            quantity
            orderLineItem {
              orderLineItemId
            }
          }
          sellerAvailableActions {
            respondByAction {
              respondAction {
                code
                displayText
              }
              responseDueAt
            }
            secondaryActions {
              __typename
              code
              displayText
              ... on OrderInquiryRefundAction {
                code
                displayText
              }
              ... on OrderInquiryReferralAction {
                code
                displayText
                referralReasons {
                  __typename
                  ... on ConfirmedDelivery {
                    code
                    displayText
                  }
                  ... on BuyerConfirmedDelivery {
                    code
                    displayText
                  }
                  ... on RefundedBuyer {
                    code
                    displayText
                  }
                }
              }
            }
          }
          requestedInformation {
            __typename
            ... on ShipmentTrackingInformationRequested {
              requester
              requestedAt
            }
            ... on SignatureConfirmationRequested {
              requester
              requestedAt
            }
          }
          providedInformation {
            submitter
            submittedAt
            submittedInformation {
              __typename
              ... on OrderInquiryShipmentTracking {
                trackingNumber
                shippingCarrier {
                  carrierCode
                  unsupportedCarrierName
                }
              }
              ... on OrderInquirySignatureConfirmation {
                trackingNumber
                signatureConfirmationProof {
                  documentId
                  filenameExtension
                  documentName
                  uploadedAt
                }
              }
            }
          }
          cases {
            caseId
            status {
              __typename
              ... on PostPurchaseCaseOpen {
                code
                displayText
              }
              ... on PostPurchaseCaseClosed {
                code
                displayText
              }
            }
            initiator
            reason {
              code
              displayText
            }
          }
        }
      }
    }
    ... on OrderInquiryNotFoundError {
      errorCode
      errorMessage
      inquiryId
    }
  }
}
    `;
export const OrderLineItemsByIdsDocument = gql`
    query OrderLineItemsByIds($input: OrderLineItemsByIdsInput!) {
  orderLineItemsByIds(input: $input) {
    __typename
    ... on OrderLineItemsByIdsSuccess {
      lineItems {
        orderLineItemId
        createdAt
        updatedAt
      }
    }
    ... on OrderLineItemsByIdsPartialFailure {
      lineItems {
        orderLineItemId
        createdAt
        updatedAt
      }
      failures {
        errorCode
        displayMessage
        inputLineItemId
        retryable
      }
      errorCode
      errorMessage
    }
    ... on OrderLineItemsByIdsCompleteFailure {
      failures {
        errorCode
        displayMessage
        inputLineItemId
        retryable
      }
      errorCode
      errorMessage
    }
  }
}
    `;
export const OrderReturnDocument = gql`
    query OrderReturn($input: OrderReturnInput!, $scenario: ExchangeAmountScenario!) {
  orderReturn(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      requester
      requestedAt
      closedAt
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
      returnLineItems {
        returnLineItemId
        requestedQuantity
        returnReason {
          code
          displayText
        }
        returnNote
        orderLineItem {
          orderLineItemId
        }
        listingRestockTasks {
          __typename
          ... on PostPurchaseListingRelistTask {
            relistStatus {
              code
              displayText
            }
            relistedListing {
              __typename
              listingId
              ... on ListingReference {
                listingId
              }
            }
          }
        }
      }
      returnNegotiation {
        latestReturnOffer {
          status {
            __typename
            code
            displayText
            ... on ReturnOfferPending {
              code
              displayText
            }
            ... on ReturnOfferAccepted {
              code
              displayText
            }
            ... on ReturnOfferDeclined {
              code
              displayText
            }
            ... on ReturnOfferExpired {
              code
              displayText
            }
          }
          proposedTerm {
            __typename
            ... on KeepItemPartialRefundTerm {
              refundAmount {
                original {
                  value
                  currency
                }
                exchangeScenario(scenario: $scenario) {
                  __typename
                  ... on ExchangeAmount {
                    amount {
                      value
                      currency
                    }
                    exchangeRate
                    exchangeAt
                  }
                  ... on InvalidExchangeScenarioInputError {
                    errorCode
                    errorMessage
                  }
                }
              }
              itemPriceRefundPercentage
              itemShippingPriceWaived
              returnLineItem {
                returnLineItemId
                requestedQuantity
                returnReason {
                  code
                  displayText
                }
                returnNote
                orderLineItem {
                  orderLineItemId
                }
              }
            }
          }
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
  }
}
    `;
export const OrdersDocument = gql`
    query Orders($input: OrdersInput!) {
  orders {
    sellerOrders(input: $input) {
      orders {
        orderId
        placedAt
        updatedAt
        logistics {
          fulfillmentPlan {
            planType
            logisticsPlanSteps {
              methodName {
                id
                displayName
              }
            }
          }
        }
        orderState {
          __typename
          ... on OrderAbandoned {
            label
            abandonedAt
            reason
          }
          ... on OrderCancelled {
            label
            cancelledAt
            reason
          }
          ... on OrderConfirmed {
            label
            fundingState {
              __typename
              ... on PaymentsCompleted {
                label
              }
              ... on PaymentsFailure {
                label
              }
              ... on PaymentsInProgress {
                label
              }
              ... on PaymentsNotStarted {
                label
              }
            }
            confirmedAt
          }
          ... on OrderPlaced {
            label
          }
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
  }
}
    `;
export const OrdersByIdsDocument = gql`
    query OrdersByIds($input: OrdersByIdsInput!) {
  ordersByIds(input: $input) {
    __typename
    ... on OrdersByIdsSuccess {
      orders {
        orderId
        placedAt
        updatedAt
        logistics {
          fulfillmentPlan {
            planType
            logisticsPlanSteps {
              methodName {
                id
                displayName
              }
            }
          }
        }
      }
    }
    ... on OrdersByIdsPartialFailure {
      orders {
        orderId
        placedAt
        updatedAt
        logistics {
          fulfillmentPlan {
            planType
            logisticsPlanSteps {
              methodName {
                id
                displayName
              }
            }
          }
        }
      }
      failures {
        errorCode
        displayMessage
        inputOrderId
        retryable
      }
      errorMessage
      errorCode
    }
    ... on OrdersByIdsCompleteFailure {
      failures {
        errorCode
        displayMessage
        inputOrderId
        retryable
      }
      errorMessage
      errorCode
    }
  }
}
    `;
export const ProcessOrderInquiryRefundDocument = gql`
    mutation ProcessOrderInquiryRefund($input: ProcessOrderInquiryRefundInput!) {
  processOrderInquiryRefund(input: $input) {
    __typename
    ... on ProcessOrderInquiryRefundSuccess {
      orderInquiry {
        __typename
        ... on ItemNotReceivedInquiry {
          inquiryId
          status {
            __typename
            ... on OrderInquiryOpen {
              code
              displayText
            }
            ... on OrderInquiryClosed {
              code
              displayText
            }
          }
          createdAt
          closedAt
          initiator
          responder
          inquirers
          lineItems {
            inquiryLineItemId
            quantity
            orderLineItem {
              orderLineItemId
            }
          }
          sellerAvailableActions {
            respondByAction {
              respondAction {
                code
                displayText
              }
              responseDueAt
            }
            secondaryActions {
              code
              displayText
            }
          }
          refunds {
            refundId
          }
        }
      }
    }
    ... on OrderInquiryActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on OrderInquiryNotFoundError {
      errorCode
      errorMessage
      inquiryId
    }
    ... on RefundAuthorizationFailedError {
      errorCode
      errorMessage
    }
    ... on RefundBlockedByPaymentDisputeError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentDeclinedError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInsufficientFundsError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInvalidError {
      errorCode
      errorMessage
    }
    ... on RefundProcessingError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const ProcessReturnRefundDocument = gql`
    mutation ProcessReturnRefund($input: ProcessReturnRefundInput!) {
  processReturnRefund(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on ReturnLineItemNotFoundError {
      errorCode
      errorMessage
      requestedLineItemIds
    }
    ... on MultipleRefundWithholdingsNotAllowedError {
      errorCode
      errorMessage
      maxAllowed
      providedCount
    }
    ... on ProcessReturnRefundInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ItemPriceRefundWithholdViolation {
          code
          displayMessage
          constraint {
            allowedPercentageRange {
              minValue
              maxValue
            }
          }
        }
        ... on ShippingPriceRefundWithholdViolation {
          code
          displayMessage
        }
      }
    }
    ... on RefundProcessingError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInvalidError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentInsufficientFundsError {
      errorCode
      errorMessage
    }
    ... on RefundInstrumentDeclinedError {
      errorCode
      errorMessage
    }
    ... on RefundBlockedByPaymentDisputeError {
      errorCode
      errorMessage
    }
    ... on RefundAuthorizationFailedError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const ProposeKeepItemWithPartialRefundDocument = gql`
    mutation ProposeKeepItemWithPartialRefund($input: ProposeKeepItemWithPartialRefundInput!, $scenario: ExchangeAmountScenario!) {
  proposeKeepItemWithPartialRefund(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
      returnNegotiation {
        latestReturnOffer {
          status {
            __typename
            code
            displayText
            ... on ReturnOfferPending {
              code
              displayText
            }
            ... on ReturnOfferAccepted {
              code
              displayText
            }
            ... on ReturnOfferDeclined {
              code
              displayText
            }
            ... on ReturnOfferExpired {
              code
              displayText
            }
          }
          proposedTerm {
            __typename
            ... on KeepItemPartialRefundTerm {
              refundAmount {
                original {
                  value
                  currency
                }
                exchangeScenario(scenario: $scenario) {
                  __typename
                  ... on ExchangeAmount {
                    amount {
                      value
                      currency
                    }
                    exchangeRate
                    exchangeAt
                  }
                  ... on InvalidExchangeScenarioInputError {
                    errorCode
                    errorMessage
                  }
                }
              }
              itemPriceRefundPercentage
              itemShippingPriceWaived
              returnLineItem {
                returnLineItemId
                requestedQuantity
                returnReason {
                  code
                  displayText
                }
                returnNote
                orderLineItem {
                  orderLineItemId
                }
              }
            }
          }
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on ReturnLineItemNotFoundError {
      errorCode
      errorMessage
      requestedLineItemIds
    }
    ... on ReturnRefundTermsRequiredError {
      errorCode
      errorMessage
    }
    ... on MultipleRefundTermsNotAllowedError {
      errorCode
      errorMessage
      maxAllowed
      providedCount
    }
    ... on ProposeKeepItemWithPartialRefundInputValidationError {
      errorCode
      errorMessage
      violations {
        code
        displayMessage
      }
    }
  }
}
    `;
export const ProvideRmaNumberDocument = gql`
    mutation ProvideRmaNumber($input: ProvideRmaNumberInput!) {
  provideRmaNumber(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on ProvideRmaNumberInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ReturnRmaNumberViolation {
          code
          displayMessage
          containsInvalidCharacters
          exceededLength
          constraint {
            rmaNumberRequired
            characterLimit {
              minLength
              maxLength
            }
          }
        }
      }
    }
  }
}
    `;
export const ProvideShipmentInfoForItemNotReceivedInquiryDocument = gql`
    mutation ProvideShipmentInfoForItemNotReceivedInquiry($input: ProvideShipmentInfoForItemNotReceivedInquiryInput!) {
  provideShipmentInfoForItemNotReceivedInquiry(input: $input) {
    __typename
    ... on ProvideShipmentInfoForItemNotReceivedInquirySuccess {
      orderInquiry {
        __typename
        closedAt
        createdAt
        initiator
        inquirers
        inquiryId
        providedInformation {
          submittedAt
          submittedInformation {
            __typename
            ... on OrderInquiryShipmentTracking {
              shippingCarrier {
                carrierCode
                unsupportedCarrierName
              }
              trackingNumber
            }
            ... on OrderInquirySignatureConfirmation {
              signatureConfirmationProof {
                documentId
                documentName
                filenameExtension
                uploadedAt
              }
              trackingNumber
            }
          }
          submitter
        }
        requestedInformation {
          requestedAt
          requester
        }
        responder
        status {
          code
          displayText
        }
        ... on ItemNotReceivedInquiry {
          inquiryId
          providedInformation {
            submitter
            submittedAt
            submittedInformation {
              __typename
              ... on OrderInquiryShipmentTracking {
                trackingNumber
                shippingCarrier {
                  carrierCode
                  unsupportedCarrierName
                }
              }
              ... on OrderInquirySignatureConfirmation {
                trackingNumber
                signatureConfirmationProof {
                  documentId
                  filenameExtension
                  documentName
                  uploadedAt
                }
              }
            }
          }
        }
      }
    }
    ... on OrderInquiryActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on OrderInquiryNotFoundError {
      errorCode
      errorMessage
      inquiryId
    }
    ... on ProvideShipmentInfoForInquiryInputValidationError {
      errorCode
      errorMessage
      violations {
        code
        displayMessage
      }
    }
  }
}
    `;
export const PurchaseQuoteLineItemsByIdsDocument = gql`
    query PurchaseQuoteLineItemsByIds($input: PurchaseQuoteLineItemsByIdsInput!) {
  purchaseQuoteLineItemsByIds(input: $input) {
    __typename
    ... on PurchaseQuoteLineItemsByIdsSuccess {
      purchaseQuoteLineItems {
        purchaseQuoteLineItemId
        lineItemSource {
          __typename
          ... on ItemCommitment {
            itemCommitmentId
          }
        }
        totals {
          total {
            original {
              value
              currency
            }
          }
        }
      }
    }
    ... on PurchaseQuoteLineItemsByIdsPartialFailure {
      purchaseQuoteLineItems {
        purchaseQuoteLineItemId
      }
      failures {
        errorCode
        displayMessage
        inputPurchaseQuoteLineItemId
        retryable
      }
      errorMessage
      errorCode
    }
    ... on PurchaseQuoteLineItemsByIdsCompleteFailure {
      failures {
        errorCode
        displayMessage
        inputPurchaseQuoteLineItemId
        retryable
      }
      errorCode
      errorMessage
    }
  }
}
    `;
export const PurchaseQuotesDocument = gql`
    query PurchaseQuotes($input: PurchaseQuotesInput!) {
  purchaseQuotes {
    sellerPurchaseQuotes(input: $input) {
      pagination {
        nextCursor
        previousCursor
      }
      purchaseQuotes {
        purchaseQuoteId
        createdAt
        updatedAt
        state {
          __typename
          ... on PurchaseQuoteRequested {
            label
          }
          ... on PurchaseQuoteActive {
            label
          }
          ... on PurchaseQuoteCancelled {
            label
            cancelledAt
            reason {
              displayName
              id
            }
          }
          ... on PurchaseQuoteCompleted {
            label
          }
          ... on PurchaseQuoteLocked {
            label
          }
          ... on PurchaseQuoteInvalid {
            label
            reason {
              displayName
              id
            }
          }
        }
      }
    }
  }
}
    `;
export const PurchaseQuotesByIdsDocument = gql`
    query PurchaseQuotesByIds($input: PurchaseQuotesByIdsInput!) {
  purchaseQuotesByIds(input: $input) {
    __typename
    ... on PurchaseQuotesByIdsCompleteFailure {
      errorCode
      errorMessage
      failures {
        displayMessage
        errorCode
        inputPurchaseQuoteId
        retryable
      }
    }
    ... on PurchaseQuotesByIdsPartialFailure {
      errorCode
      errorMessage
      failures {
        displayMessage
        errorCode
        inputPurchaseQuoteId
        retryable
      }
      purchaseQuotes {
        purchaseQuoteId
        updatedAt
        createdAt
        state {
          __typename
          ... on PurchaseQuoteActive {
            label
          }
          ... on PurchaseQuoteCancelled {
            cancelledAt
            label
            reason {
              displayName
              id
            }
          }
          ... on PurchaseQuoteCompleted {
            label
          }
          ... on PurchaseQuoteInvalid {
            label
            reason {
              displayName
              id
            }
          }
          ... on PurchaseQuoteLocked {
            label
          }
          ... on PurchaseQuoteRequested {
            label
          }
        }
      }
    }
    ... on PurchaseQuotesByIdsSuccess {
      purchaseQuotes {
        purchaseQuoteId
        updatedAt
        createdAt
        state {
          __typename
          ... on PurchaseQuoteActive {
            label
          }
          ... on PurchaseQuoteCancelled {
            cancelledAt
            label
            reason {
              displayName
              id
            }
          }
          ... on PurchaseQuoteCompleted {
            label
          }
          ... on PurchaseQuoteInvalid {
            label
            reason {
              displayName
              id
            }
          }
          ... on PurchaseQuoteLocked {
            label
          }
          ... on PurchaseQuoteRequested {
            label
          }
        }
      }
    }
  }
}
    `;
export const RecordReturnLabelSentOfflineDocument = gql`
    mutation RecordReturnLabelSentOffline($input: RecordReturnLabelSentOfflineInput!) {
  recordReturnLabelSentOffline(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
      closedAt
      requestedAt
      requester
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on RecordReturnLabelSentOfflineInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ReturnTrackingNumberViolation {
          code
          displayMessage
          containsInvalidCharacters
          exceededLength
          duplicateTrackingNumber
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
        }
        ... on ReturnShippingCarrierNameViolation {
          code
          displayMessage
          containsInvalidCharacters
          exceededLength
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
        }
      }
    }
  }
}
    `;
export const RecordReturnReceivedDocument = gql`
    mutation RecordReturnReceived($input: RecordReturnReceivedInput!) {
  recordReturnReceived(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
      closedAt
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
  }
}
    `;
export const RequestPurchaseQuoteDocument = gql`
    mutation RequestPurchaseQuote($input: RequestPurchaseQuoteInput!) {
  requestPurchaseQuote(input: $input) {
    __typename
    ... on RequestPurchaseQuoteBusinessError {
      errorCode
      errorMessage
      retryable
    }
    ... on RequestPurchaseQuoteSuccess {
      purchaseQuote {
        purchaseQuoteId
      }
    }
  }
}
    `;
export const SellerContractCancellationsDocument = gql`
    query SellerContractCancellations($input: SellerContractCancellationsInput!) {
  sellerContractCancellations(input: $input) {
    __typename
    ... on ContractCancellationInvalidDateRangeError {
      errorCode
      errorMessage
    }
    ... on ContractCancellationInvalidPageSizeError {
      errorCode
      errorMessage
      maxAllowedPageSize
    }
    ... on ContractCancellationInvalidSearchInputError {
      errorCode
      errorMessage
    }
    ... on SellerContractCancellationsSuccess {
      contractCancellations {
        cancellationId
        closedAt
        reason {
          code
          displayText
        }
        refunds {
          refundId
        }
        requestedAt
        requester
        requesterNote
        status {
          code
          displayText
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
  }
}
    `;
export const SellerOrderInquiriesDocument = gql`
    query SellerOrderInquiries($input: SellerOrderInquiriesInput!) {
  sellerOrderInquiries(input: $input) {
    __typename
    ... on SellerOrderInquiries {
      orderInquiries {
        __typename
        closedAt
        createdAt
        initiator
        inquirers
        inquiryId
        providedInformation {
          submittedAt
          submittedInformation {
            __typename
            ... on OrderInquiryShipmentTracking {
              trackingNumber
              shippingCarrier {
                carrierCode
                unsupportedCarrierName
              }
            }
            ... on OrderInquirySignatureConfirmation {
              signatureConfirmationProof {
                documentId
                documentName
                filenameExtension
                uploadedAt
              }
              trackingNumber
            }
          }
          submitter
        }
        requestedInformation {
          requestedAt
          requester
        }
        responder
        status {
          code
          displayText
        }
        ... on ItemNotReceivedInquiry {
          inquiryId
          status {
            __typename
            ... on OrderInquiryOpen {
              code
              displayText
            }
            ... on OrderInquiryClosed {
              code
              displayText
            }
          }
          createdAt
          closedAt
          initiator
          responder
          inquirers
          lineItems {
            inquiryLineItemId
            quantity
            orderLineItem {
              orderLineItemId
            }
          }
          sellerAvailableActions {
            respondByAction {
              respondAction {
                code
                displayText
              }
              responseDueAt
            }
            secondaryActions {
              code
              displayText
            }
          }
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
    ... on OrderInquiryInvalidDateRangeError {
      errorCode
      errorMessage
    }
    ... on OrderInquiryInvalidPageSizeError {
      errorCode
      errorMessage
      maxAllowedPageSize
      minAllowedPageSize
      requestedPageSize
    }
    ... on OrderInquiryInvalidSearchInputError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const SellerOrderReturnsDocument = gql`
    query SellerOrderReturns($input: SellerOrderReturnsInput!, $scenario: ExchangeAmountScenario!) {
  sellerOrderReturns(input: $input) {
    __typename
    ... on SellerOrderReturns {
      orderReturns {
        returnId
        requester
        requestedAt
        closedAt
        status {
          __typename
          code
          displayText
          ... on ReturnRequested {
            code
            displayText
          }
          ... on ReturnOpen {
            code
            displayText
          }
          ... on ReturnDeclined {
            code
            displayText
          }
          ... on ReturnCancelled {
            code
            displayText
          }
          ... on ReturnClosed {
            code
            displayText
          }
        }
        returnLineItems {
          returnLineItemId
          requestedQuantity
          returnReason {
            code
            displayText
          }
          returnNote
          orderLineItem {
            orderLineItemId
          }
          listingRestockTasks {
            __typename
            ... on PostPurchaseListingRelistTask {
              relistStatus {
                code
                displayText
              }
              relistedListing {
                __typename
                ... on ListingReference {
                  listingId
                }
              }
            }
          }
        }
        returnNegotiation {
          latestReturnOffer {
            status {
              __typename
              code
              displayText
              ... on ReturnOfferPending {
                code
                displayText
              }
              ... on ReturnOfferAccepted {
                code
                displayText
              }
              ... on ReturnOfferDeclined {
                code
                displayText
              }
              ... on ReturnOfferExpired {
                code
                displayText
              }
            }
            proposedTerm {
              __typename
              ... on KeepItemPartialRefundTerm {
                refundAmount {
                  original {
                    value
                    currency
                  }
                  exchangeScenario(scenario: $scenario) {
                    __typename
                    ... on ExchangeAmount {
                      amount {
                        value
                        currency
                      }
                      exchangeRate
                      exchangeAt
                    }
                    ... on InvalidExchangeScenarioInputError {
                      errorCode
                      errorMessage
                    }
                  }
                }
                itemPriceRefundPercentage
                itemShippingPriceWaived
              }
            }
          }
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
    }
    ... on ReturnInvalidDateRangeError {
      errorCode
      errorMessage
    }
    ... on ReturnInvalidPageSizeError {
      errorCode
      errorMessage
      maxAllowedPageSize
      minAllowedPageSize
      requestedPageSize
    }
    ... on ReturnInvalidSearchInputError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const SellerReturnPreferenceDocument = gql`
    query SellerReturnPreference($input: SellerReturnPreferenceInput!) {
  sellerReturnPreference(input: $input) {
    __typename
    ... on SellerReturnPreferences {
      listingMarketplace
      rmaPreference {
        preferenceStatus
      }
    }
    ... on ReturnPreferenceNotFoundError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const SendOrderInquiryMessageDocument = gql`
    mutation SendOrderInquiryMessage($input: SendOrderInquiryMessageInput!) {
  sendOrderInquiryMessage(input: $input) {
    __typename
    ... on SendOrderInquiryMessageSuccess {
      orderInquiry {
        __typename
        closedAt
        createdAt
        initiator
        inquirers
        inquiryId
        providedInformation {
          submittedAt
          submittedInformation {
            __typename
            ... on OrderInquiryShipmentTracking {
              shippingCarrier {
                carrierCode
                unsupportedCarrierName
              }
              trackingNumber
            }
            ... on OrderInquirySignatureConfirmation {
              signatureConfirmationProof {
                documentId
                documentName
                filenameExtension
                uploadedAt
              }
              trackingNumber
            }
          }
          submitter
        }
        requestedInformation {
          requestedAt
          requester
        }
        responder
        status {
          code
          displayText
        }
        ... on ItemNotReceivedInquiry {
          inquiryId
          status {
            __typename
            ... on OrderInquiryOpen {
              code
              displayText
            }
            ... on OrderInquiryClosed {
              code
              displayText
            }
          }
          createdAt
          closedAt
          initiator
          responder
          inquirers
          lineItems {
            inquiryLineItemId
            quantity
            orderLineItem {
              orderLineItemId
            }
          }
          sellerAvailableActions {
            respondByAction {
              respondAction {
                code
                displayText
              }
              responseDueAt
            }
            secondaryActions {
              code
              displayText
            }
          }
          requestedInformation {
            __typename
            ... on ShipmentTrackingInformationRequested {
              requester
              requestedAt
            }
            ... on SignatureConfirmationRequested {
              requester
              requestedAt
            }
          }
          providedInformation {
            submitter
            submittedAt
            submittedInformation {
              __typename
              ... on OrderInquiryShipmentTracking {
                trackingNumber
                shippingCarrier {
                  carrierCode
                  unsupportedCarrierName
                }
              }
              ... on OrderInquirySignatureConfirmation {
                trackingNumber
                signatureConfirmationProof {
                  documentId
                  filenameExtension
                  documentName
                  uploadedAt
                }
              }
            }
          }
          cases {
            caseId
            status {
              __typename
              ... on PostPurchaseCaseOpen {
                code
                displayText
              }
              ... on PostPurchaseCaseClosed {
                code
                displayText
              }
            }
            reason {
              code
              displayText
            }
          }
          refunds {
            refundId
          }
        }
      }
    }
    ... on OrderInquiryNotFoundError {
      errorCode
      errorMessage
      inquiryId
    }
    ... on OrderInquiryActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on SendOrderInquiryMessageInputValidationError {
      errorCode
      errorMessage
      violations {
        code
        displayMessage
      }
    }
  }
}
    `;
export const SendReturnMessageDocument = gql`
    mutation SendReturnMessage($input: SendReturnMessageInput!) {
  sendReturnMessage(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
      closedAt
      requester
      requestedAt
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on SendReturnMessageInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ReturnNoteViolation {
          code
          displayMessage
          exceededLength
          constraint {
            characterLimit {
              minLength
              maxLength
            }
          }
        }
      }
    }
  }
}
    `;
export const SubmitOrderInquiryReferralDocument = gql`
    mutation SubmitOrderInquiryReferral($input: SubmitOrderInquiryReferralInput!) {
  submitOrderInquiryReferral(input: $input) {
    __typename
    ... on SubmitOrderInquiryReferralSuccess {
      orderInquiry {
        __typename
        closedAt
        createdAt
        initiator
        inquirers
        inquiryId
        providedInformation {
          submittedInformation {
            __typename
            ... on OrderInquiryShipmentTracking {
              shippingCarrier {
                carrierCode
                unsupportedCarrierName
              }
              trackingNumber
            }
            ... on OrderInquirySignatureConfirmation {
              signatureConfirmationProof {
                documentId
                documentName
                filenameExtension
                uploadedAt
              }
              trackingNumber
            }
          }
          submittedAt
          submitter
        }
        requestedInformation {
          requestedAt
          requester
        }
        responder
        status {
          code
          displayText
        }
        ... on ItemNotReceivedInquiry {
          inquiryId
          status {
            __typename
            ... on OrderInquiryOpen {
              code
              displayText
            }
            ... on OrderInquiryClosed {
              code
              displayText
            }
          }
          createdAt
          closedAt
          initiator
          responder
          inquirers
          lineItems {
            inquiryLineItemId
            quantity
            orderLineItem {
              orderLineItemId
            }
          }
          sellerAvailableActions {
            respondByAction {
              respondAction {
                code
                displayText
              }
              responseDueAt
            }
            secondaryActions {
              code
              displayText
            }
          }
          cases {
            caseId
            status {
              __typename
              ... on PostPurchaseCaseOpen {
                code
                displayText
              }
              ... on PostPurchaseCaseClosed {
                code
                displayText
              }
            }
            initiator
            reason {
              code
              displayText
            }
          }
          refunds {
            refundId
          }
        }
      }
    }
    ... on OrderInquiryActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on OrderInquiryNotFoundError {
      inquiryId
      errorCode
      errorMessage
    }
    ... on SubmitOrderInquiryReferralInputValidationError {
      errorCode
      errorMessage
      violations {
        code
        displayMessage
      }
    }
  }
}
    `;
export const SubmitReturnReferralDocument = gql`
    mutation SubmitReturnReferral($input: SubmitReturnReferralInput!) {
  submitReturnReferral(input: $input) {
    __typename
    ... on OrderReturn {
      returnId
      status {
        __typename
        code
        displayText
        ... on ReturnRequested {
          code
          displayText
        }
        ... on ReturnOpen {
          code
          displayText
        }
        ... on ReturnDeclined {
          code
          displayText
        }
        ... on ReturnCancelled {
          code
          displayText
        }
        ... on ReturnClosed {
          code
          displayText
        }
      }
      closedAt
    }
    ... on ReturnNotFoundError {
      errorCode
      errorMessage
      requestedReturnId
    }
    ... on ReturnActionNotPermittedError {
      errorCode
      errorMessage
      availableActions {
        code
        displayText
      }
    }
    ... on SubmitReturnReferralInputValidationError {
      errorCode
      errorMessage
      violations {
        __typename
        code
        displayMessage
        ... on ReturnReferralReasonViolation {
          code
          displayMessage
          invalidReferralReason
          constraint {
            validReferralReasons {
              __typename
              ... on UnresponsiveTradingPartner {
                code
                displayText
              }
              ... on UnableToReachAgreement {
                code
                displayText
              }
              ... on RefundNotReceived {
                code
                displayText
              }
              ... on NoRefundForReturnShipping {
                code
                displayText
              }
              ... on ReturnedWrongItem {
                code
                displayText
              }
              ... on ReturnNotReceived {
                code
                displayText
              }
              ... on ReceivedEmptyBox {
                code
                displayText
              }
              ... on DamagedItemReturned {
                code
                displayText
              }
              ... on OtherReferralReason {
                code
                displayText
              }
            }
          }
        }
      }
    }
  }
}
    `;
export const UpdateSellerReturnResponseRuleConditionDocument = gql`
    mutation UpdateSellerReturnResponseRuleCondition($input: UpdateSellerReturnResponseRuleConditionInput!) {
  updateSellerReturnResponseRuleCondition(input: $input) {
    __typename
    ... on ReturnResponseRule {
      ruleId
      name
      priority
      responseStrategy {
        code
        displayText
      }
      status {
        code
        displayText
      }
      conditionSet {
        operator
        conditions {
          __typename
          ... on ReturnRefundRangeCondition {
            minRefundAmount {
              value
              currency
            }
            maxRefundAmount {
              value
              currency
            }
          }
          ... on ReturnReasonCondition {
            returnReasonList {
              code
              displayText
            }
          }
          ... on ReturnItemCategoryCondition {
            categories {
              categoryId
            }
          }
          ... on ReturnShipmentOriginCountryCondition {
            returnShipmentOriginCountries
          }
          ... on ReturnItemLocationCountryCondition {
            itemLocationCountries
          }
          ... on ReturnListingGroupCondition {
            returnRuleListingGroupId
          }
        }
      }
    }
    ... on ReturnRuleNameError {
      errorCode
      errorMessage
      containsInvalidCharacters
      duplicateRuleName
      nameConstraint {
        characterLimit {
          minLength
          maxLength
        }
        allowedPattern
      }
    }
    ... on ReturnRuleInvalidConditionsError {
      errorCode
      errorMessage
      ruleConditionViolation {
        code
        displayMessage
      }
    }
    ... on ReturnRuleNotFoundError {
      errorCode
      errorMessage
      requestedRuleId
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
    ... on ReturnRuleMissingConditionError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const UpdateSellerReturnResponseRulesPrioritiesDocument = gql`
    mutation UpdateSellerReturnResponseRulesPriorities($input: UpdateSellerReturnResponseRulesPrioritiesInput!) {
  updateSellerReturnResponseRulesPriorities(input: $input) {
    __typename
    ... on UpdateSellerReturnResponseRulesPrioritiesSuccess {
      returnResponseRules {
        ruleId
        name
        priority
        status {
          code
          displayText
        }
        responseStrategy {
          code
          displayText
        }
        conditionSet {
          operator
          conditions {
            __typename
            ... on ReturnItemCategoryCondition {
              categories {
                categoryId
              }
            }
            ... on ReturnItemLocationCountryCondition {
              itemLocationCountries
            }
            ... on ReturnListingGroupCondition {
              returnRuleListingGroupId
            }
            ... on ReturnReasonCondition {
              returnReasonList {
                code
                displayText
              }
            }
            ... on ReturnRefundRangeCondition {
              maxRefundAmount {
                currency
                value
              }
              minRefundAmount {
                currency
                value
              }
            }
            ... on ReturnShipmentOriginCountryCondition {
              returnShipmentOriginCountries
            }
          }
        }
      }
    }
    ... on ReturnRuleMissingRuleIdsError {
      errorCode
      errorMessage
      missingRuleIds
    }
    ... on ReturnRuleDuplicateRuleIdsError {
      errorCode
      errorMessage
      duplicateRuleIds
    }
    ... on ReturnRuleInvalidRuleIdsError {
      errorCode
      errorMessage
      invalidRuleIds
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const UpdateSellerReturnRuleStatusDocument = gql`
    mutation UpdateSellerReturnRuleStatus($input: UpdateSellerReturnRuleStatusInput!) {
  updateSellerReturnRuleStatus(input: $input) {
    __typename
    ... on ReturnToAddressRule {
      ruleId
      name
      priority
      status {
        code
        displayText
      }
      addressRoutingStrategy {
        __typename
        code
        displayText
        ... on ReturnToSpecificAddressStrategy {
          code
          displayText
          returnAddress {
            addressId
            addressLine1
            addressLine2
            city
            stateOrProvince
            postalCode
            countryCode
          }
        }
        ... on ReturnToNearestSellerAddressStrategy {
          code
          displayText
        }
        ... on ReturnToOriginalShipFromAddressStrategy {
          code
          displayText
        }
      }
      conditionSet {
        conditions {
          __typename
          ... on ReturnItemCategoryCondition {
            categories {
              categoryId
            }
          }
          ... on ReturnItemLocationCountryCondition {
            itemLocationCountries
          }
          ... on ReturnListingGroupCondition {
            returnRuleListingGroupId
          }
          ... on ReturnReasonCondition {
            returnReasonList {
              code
              displayText
            }
          }
          ... on ReturnRefundRangeCondition {
            maxRefundAmount {
              currency
              value
            }
            minRefundAmount {
              currency
              value
            }
          }
          ... on ReturnShipmentOriginCountryCondition {
            returnShipmentOriginCountries
          }
        }
        operator
      }
    }
    ... on ReturnResponseRule {
      ruleId
      name
      priority
      status {
        code
        displayText
      }
      responseStrategy {
        code
        displayText
      }
      conditionSet {
        conditions {
          __typename
          ... on ReturnItemCategoryCondition {
            categories {
              id
            }
          }
          ... on ReturnItemLocationCountryCondition {
            itemLocationCountries
          }
          ... on ReturnListingGroupCondition {
            returnRuleListingGroupId
          }
          ... on ReturnReasonCondition {
            returnReasonList {
              code
              displayText
            }
          }
          ... on ReturnRefundRangeCondition {
            maxRefundAmount {
              currency
              value
            }
            minRefundAmount {
              currency
              value
            }
          }
          ... on ReturnShipmentOriginCountryCondition {
            returnShipmentOriginCountries
          }
        }
        operator
      }
    }
    ... on ReturnRuleNotFoundError {
      errorCode
      errorMessage
      requestedRuleId
    }
    ... on ReturnRuleStatusUpdateBlockedError {
      errorCode
      errorMessage
      requestedRuleId
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const UpdateSellerReturnToAddressRuleConditionDocument = gql`
    mutation UpdateSellerReturnToAddressRuleCondition($input: UpdateSellerReturnToAddressRuleConditionInput!) {
  updateSellerReturnToAddressRuleCondition(input: $input) {
    __typename
    ... on ReturnToAddressRule {
      ruleId
      name
      priority
      status {
        code
        displayText
      }
      addressRoutingStrategy {
        __typename
        code
        displayText
        ... on ReturnToSpecificAddressStrategy {
          returnAddress {
            addressLine1
            city
            stateOrProvince
            postalCode
            countryCode
          }
        }
      }
      conditionSet {
        operator
        conditions {
          __typename
          ... on ReturnShipmentOriginCountryCondition {
            returnShipmentOriginCountries
          }
          ... on ReturnRefundRangeCondition {
            minRefundAmount {
              value
              currency
            }
            maxRefundAmount {
              value
              currency
            }
          }
          ... on ReturnReasonCondition {
            returnReasonList {
              code
              displayText
            }
          }
          ... on ReturnItemCategoryCondition {
            categories {
              categoryId
            }
          }
          ... on ReturnListingGroupCondition {
            returnRuleListingGroupId
          }
          ... on ReturnItemLocationCountryCondition {
            itemLocationCountries
          }
        }
      }
    }
    ... on ReturnRuleNotFoundError {
      errorCode
      errorMessage
      requestedRuleId
    }
    ... on ReturnRuleInvalidConditionsError {
      errorCode
      errorMessage
      ruleConditionViolation {
        code
        displayMessage
      }
    }
    ... on ReturnRuleNameError {
      errorCode
      errorMessage
      containsInvalidCharacters
      duplicateRuleName
      nameConstraint {
        allowedPattern
        characterLimit {
          maxLength
          minLength
        }
      }
    }
    ... on ReturnToAddressRequiredError {
      errorCode
      errorMessage
      addressRoutingStrategy {
        code
        displayText
      }
    }
    ... on ReturnRuleMissingConditionError {
      errorCode
      errorMessage
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const UpdateSellerReturnToAddressRulesPrioritiesDocument = gql`
    mutation UpdateSellerReturnToAddressRulesPriorities($input: UpdateSellerReturnToAddressRulesPrioritiesInput!) {
  updateSellerReturnToAddressRulesPriorities(input: $input) {
    __typename
    ... on UpdateSellerReturnToAddressRulesPrioritiesSuccess {
      returnToAddressRules {
        ruleId
        name
        priority
        status {
          code
          displayText
        }
        addressRoutingStrategy {
          __typename
          code
          displayText
          ... on ReturnToSpecificAddressStrategy {
            code
            displayText
            returnAddress {
              addressId
              addressLine1
              addressLine2
              city
              stateOrProvince
              postalCode
              countryCode
            }
          }
          ... on ReturnToNearestSellerAddressStrategy {
            code
            displayText
          }
          ... on ReturnToOriginalShipFromAddressStrategy {
            code
            displayText
          }
        }
        conditionSet {
          operator
          conditions {
            __typename
            ... on ReturnItemCategoryCondition {
              categories {
                categoryId
              }
            }
            ... on ReturnItemLocationCountryCondition {
              itemLocationCountries
            }
            ... on ReturnListingGroupCondition {
              returnRuleListingGroupId
            }
            ... on ReturnReasonCondition {
              returnReasonList {
                displayText
                code
              }
            }
            ... on ReturnRefundRangeCondition {
              maxRefundAmount {
                currency
                value
              }
              minRefundAmount {
                currency
                value
              }
            }
            ... on ReturnShipmentOriginCountryCondition {
              returnShipmentOriginCountries
            }
          }
        }
      }
    }
    ... on ReturnRuleMissingRuleIdsError {
      errorCode
      errorMessage
      missingRuleIds
    }
    ... on ReturnRuleDuplicateRuleIdsError {
      errorCode
      errorMessage
      duplicateRuleIds
    }
    ... on ReturnRuleInvalidRuleIdsError {
      errorCode
      errorMessage
      invalidRuleIds
    }
    ... on ReturnRuleFeatureNotEnabledError {
      errorCode
      errorMessage
    }
  }
}
    `;
export const UpdateSellerRmaPreferenceDocument = gql`
    mutation UpdateSellerRmaPreference($input: UpdateSellerRmaPreferenceInput!) {
  updateSellerRmaPreference(input: $input) {
    __typename
    ... on SellerReturnPreferences {
      listingMarketplace
      rmaPreference {
        preferenceStatus
      }
    }
    ... on ReturnPreferenceNotFoundError {
      errorCode
      errorMessage
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    AppendSellerReturnResponseRule(variables: AppendSellerReturnResponseRuleMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AppendSellerReturnResponseRuleMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<AppendSellerReturnResponseRuleMutation>({ document: AppendSellerReturnResponseRuleDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AppendSellerReturnResponseRule', 'mutation', variables);
    },
    AppendSellerReturnToAddressRule(variables: AppendSellerReturnToAddressRuleMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AppendSellerReturnToAddressRuleMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<AppendSellerReturnToAddressRuleMutation>({ document: AppendSellerReturnToAddressRuleDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AppendSellerReturnToAddressRule', 'mutation', variables);
    },
    ApproveContractCancellation(variables: ApproveContractCancellationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ApproveContractCancellationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ApproveContractCancellationMutation>({ document: ApproveContractCancellationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ApproveContractCancellation', 'mutation', variables);
    },
    ApproveReturn(variables: ApproveReturnMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ApproveReturnMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ApproveReturnMutation>({ document: ApproveReturnDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ApproveReturn', 'mutation', variables);
    },
    AttachReturnShipmentLabel(variables: AttachReturnShipmentLabelMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AttachReturnShipmentLabelMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<AttachReturnShipmentLabelMutation>({ document: AttachReturnShipmentLabelDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AttachReturnShipmentLabel', 'mutation', variables);
    },
    BulkUpdateItemCommitmentTags(variables: BulkUpdateItemCommitmentTagsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<BulkUpdateItemCommitmentTagsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<BulkUpdateItemCommitmentTagsMutation>({ document: BulkUpdateItemCommitmentTagsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'BulkUpdateItemCommitmentTags', 'mutation', variables);
    },
    BulkUpdateOrderTags(variables: BulkUpdateOrderTagsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<BulkUpdateOrderTagsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<BulkUpdateOrderTagsMutation>({ document: BulkUpdateOrderTagsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'BulkUpdateOrderTags', 'mutation', variables);
    },
    BulkUpdatePurchaseQuotes(variables: BulkUpdatePurchaseQuotesMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<BulkUpdatePurchaseQuotesMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<BulkUpdatePurchaseQuotesMutation>({ document: BulkUpdatePurchaseQuotesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'BulkUpdatePurchaseQuotes', 'mutation', variables);
    },
    CommitToPurchase(variables: CommitToPurchaseMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CommitToPurchaseMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CommitToPurchaseMutation>({ document: CommitToPurchaseDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CommitToPurchase', 'mutation', variables);
    },
    ContractCancellation(variables: ContractCancellationQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ContractCancellationQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ContractCancellationQuery>({ document: ContractCancellationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ContractCancellation', 'query', variables);
    },
    CreateItemCommitmentCancellation(variables: CreateItemCommitmentCancellationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateItemCommitmentCancellationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateItemCommitmentCancellationMutation>({ document: CreateItemCommitmentCancellationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateItemCommitmentCancellation', 'mutation', variables);
    },
    CreateOrderCancellation(variables: CreateOrderCancellationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateOrderCancellationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateOrderCancellationMutation>({ document: CreateOrderCancellationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateOrderCancellation', 'mutation', variables);
    },
    CreatePurchaseQuote(variables: CreatePurchaseQuoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePurchaseQuoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePurchaseQuoteMutation>({ document: CreatePurchaseQuoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePurchaseQuote', 'mutation', variables);
    },
    CreatePurchaseQuoteCancellation(variables: CreatePurchaseQuoteCancellationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePurchaseQuoteCancellationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePurchaseQuoteCancellationMutation>({ document: CreatePurchaseQuoteCancellationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePurchaseQuoteCancellation', 'mutation', variables);
    },
    DeclineContractCancellation(variables: DeclineContractCancellationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeclineContractCancellationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeclineContractCancellationMutation>({ document: DeclineContractCancellationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeclineContractCancellation', 'mutation', variables);
    },
    DeclineReturn(variables: DeclineReturnMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeclineReturnMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeclineReturnMutation>({ document: DeclineReturnDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeclineReturn', 'mutation', variables);
    },
    DeleteSellerReturnRule(variables: DeleteSellerReturnRuleMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteSellerReturnRuleMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteSellerReturnRuleMutation>({ document: DeleteSellerReturnRuleDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteSellerReturnRule', 'mutation', variables);
    },
    ItemCommitments(variables: ItemCommitmentsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ItemCommitmentsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ItemCommitmentsQuery>({ document: ItemCommitmentsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ItemCommitments', 'query', variables);
    },
    ItemCommitmentsByIds(variables: ItemCommitmentsByIdsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ItemCommitmentsByIdsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ItemCommitmentsByIdsQuery>({ document: ItemCommitmentsByIdsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ItemCommitmentsByIds', 'query', variables);
    },
    MarkItemCommitmentsPaid(variables: MarkItemCommitmentsPaidMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MarkItemCommitmentsPaidMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<MarkItemCommitmentsPaidMutation>({ document: MarkItemCommitmentsPaidDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'MarkItemCommitmentsPaid', 'mutation', variables);
    },
    MarkOrdersPaid(variables: MarkOrdersPaidMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MarkOrdersPaidMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<MarkOrdersPaidMutation>({ document: MarkOrdersPaidDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'MarkOrdersPaid', 'mutation', variables);
    },
    OrderInquiry(variables: OrderInquiryQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OrderInquiryQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OrderInquiryQuery>({ document: OrderInquiryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OrderInquiry', 'query', variables);
    },
    OrderLineItemsByIds(variables: OrderLineItemsByIdsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OrderLineItemsByIdsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OrderLineItemsByIdsQuery>({ document: OrderLineItemsByIdsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OrderLineItemsByIds', 'query', variables);
    },
    OrderReturn(variables: OrderReturnQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OrderReturnQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OrderReturnQuery>({ document: OrderReturnDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OrderReturn', 'query', variables);
    },
    Orders(variables: OrdersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OrdersQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OrdersQuery>({ document: OrdersDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Orders', 'query', variables);
    },
    OrdersByIds(variables: OrdersByIdsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OrdersByIdsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OrdersByIdsQuery>({ document: OrdersByIdsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OrdersByIds', 'query', variables);
    },
    ProcessOrderInquiryRefund(variables: ProcessOrderInquiryRefundMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProcessOrderInquiryRefundMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProcessOrderInquiryRefundMutation>({ document: ProcessOrderInquiryRefundDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ProcessOrderInquiryRefund', 'mutation', variables);
    },
    ProcessReturnRefund(variables: ProcessReturnRefundMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProcessReturnRefundMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProcessReturnRefundMutation>({ document: ProcessReturnRefundDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ProcessReturnRefund', 'mutation', variables);
    },
    ProposeKeepItemWithPartialRefund(variables: ProposeKeepItemWithPartialRefundMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProposeKeepItemWithPartialRefundMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProposeKeepItemWithPartialRefundMutation>({ document: ProposeKeepItemWithPartialRefundDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ProposeKeepItemWithPartialRefund', 'mutation', variables);
    },
    ProvideRmaNumber(variables: ProvideRmaNumberMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProvideRmaNumberMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProvideRmaNumberMutation>({ document: ProvideRmaNumberDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ProvideRmaNumber', 'mutation', variables);
    },
    ProvideShipmentInfoForItemNotReceivedInquiry(variables: ProvideShipmentInfoForItemNotReceivedInquiryMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProvideShipmentInfoForItemNotReceivedInquiryMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProvideShipmentInfoForItemNotReceivedInquiryMutation>({ document: ProvideShipmentInfoForItemNotReceivedInquiryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ProvideShipmentInfoForItemNotReceivedInquiry', 'mutation', variables);
    },
    PurchaseQuoteLineItemsByIds(variables: PurchaseQuoteLineItemsByIdsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PurchaseQuoteLineItemsByIdsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PurchaseQuoteLineItemsByIdsQuery>({ document: PurchaseQuoteLineItemsByIdsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PurchaseQuoteLineItemsByIds', 'query', variables);
    },
    PurchaseQuotes(variables: PurchaseQuotesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PurchaseQuotesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PurchaseQuotesQuery>({ document: PurchaseQuotesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PurchaseQuotes', 'query', variables);
    },
    PurchaseQuotesByIds(variables: PurchaseQuotesByIdsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PurchaseQuotesByIdsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PurchaseQuotesByIdsQuery>({ document: PurchaseQuotesByIdsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PurchaseQuotesByIds', 'query', variables);
    },
    RecordReturnLabelSentOffline(variables: RecordReturnLabelSentOfflineMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RecordReturnLabelSentOfflineMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RecordReturnLabelSentOfflineMutation>({ document: RecordReturnLabelSentOfflineDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RecordReturnLabelSentOffline', 'mutation', variables);
    },
    RecordReturnReceived(variables: RecordReturnReceivedMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RecordReturnReceivedMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RecordReturnReceivedMutation>({ document: RecordReturnReceivedDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RecordReturnReceived', 'mutation', variables);
    },
    RequestPurchaseQuote(variables: RequestPurchaseQuoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RequestPurchaseQuoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RequestPurchaseQuoteMutation>({ document: RequestPurchaseQuoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RequestPurchaseQuote', 'mutation', variables);
    },
    SellerContractCancellations(variables: SellerContractCancellationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerContractCancellationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerContractCancellationsQuery>({ document: SellerContractCancellationsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerContractCancellations', 'query', variables);
    },
    SellerOrderInquiries(variables: SellerOrderInquiriesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerOrderInquiriesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerOrderInquiriesQuery>({ document: SellerOrderInquiriesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerOrderInquiries', 'query', variables);
    },
    SellerOrderReturns(variables: SellerOrderReturnsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerOrderReturnsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerOrderReturnsQuery>({ document: SellerOrderReturnsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerOrderReturns', 'query', variables);
    },
    SellerReturnPreference(variables: SellerReturnPreferenceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerReturnPreferenceQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerReturnPreferenceQuery>({ document: SellerReturnPreferenceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerReturnPreference', 'query', variables);
    },
    SendOrderInquiryMessage(variables: SendOrderInquiryMessageMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SendOrderInquiryMessageMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SendOrderInquiryMessageMutation>({ document: SendOrderInquiryMessageDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SendOrderInquiryMessage', 'mutation', variables);
    },
    SendReturnMessage(variables: SendReturnMessageMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SendReturnMessageMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SendReturnMessageMutation>({ document: SendReturnMessageDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SendReturnMessage', 'mutation', variables);
    },
    SubmitOrderInquiryReferral(variables: SubmitOrderInquiryReferralMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SubmitOrderInquiryReferralMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SubmitOrderInquiryReferralMutation>({ document: SubmitOrderInquiryReferralDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SubmitOrderInquiryReferral', 'mutation', variables);
    },
    SubmitReturnReferral(variables: SubmitReturnReferralMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SubmitReturnReferralMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SubmitReturnReferralMutation>({ document: SubmitReturnReferralDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SubmitReturnReferral', 'mutation', variables);
    },
    UpdateSellerReturnResponseRuleCondition(variables: UpdateSellerReturnResponseRuleConditionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSellerReturnResponseRuleConditionMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSellerReturnResponseRuleConditionMutation>({ document: UpdateSellerReturnResponseRuleConditionDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSellerReturnResponseRuleCondition', 'mutation', variables);
    },
    UpdateSellerReturnResponseRulesPriorities(variables: UpdateSellerReturnResponseRulesPrioritiesMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSellerReturnResponseRulesPrioritiesMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSellerReturnResponseRulesPrioritiesMutation>({ document: UpdateSellerReturnResponseRulesPrioritiesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSellerReturnResponseRulesPriorities', 'mutation', variables);
    },
    UpdateSellerReturnRuleStatus(variables: UpdateSellerReturnRuleStatusMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSellerReturnRuleStatusMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSellerReturnRuleStatusMutation>({ document: UpdateSellerReturnRuleStatusDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSellerReturnRuleStatus', 'mutation', variables);
    },
    UpdateSellerReturnToAddressRuleCondition(variables: UpdateSellerReturnToAddressRuleConditionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSellerReturnToAddressRuleConditionMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSellerReturnToAddressRuleConditionMutation>({ document: UpdateSellerReturnToAddressRuleConditionDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSellerReturnToAddressRuleCondition', 'mutation', variables);
    },
    UpdateSellerReturnToAddressRulesPriorities(variables: UpdateSellerReturnToAddressRulesPrioritiesMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSellerReturnToAddressRulesPrioritiesMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSellerReturnToAddressRulesPrioritiesMutation>({ document: UpdateSellerReturnToAddressRulesPrioritiesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSellerReturnToAddressRulesPriorities', 'mutation', variables);
    },
    UpdateSellerRmaPreference(variables: UpdateSellerRmaPreferenceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSellerRmaPreferenceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSellerRmaPreferenceMutation>({ document: UpdateSellerRmaPreferenceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSellerRmaPreference', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;