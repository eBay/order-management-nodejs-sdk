# Order Management Node.js SDK

TypeScript client for eBay fulfillment, logistics, post-order, and related GraphQL operations.

## Requirements

- Node.js 18 or later
- An eBay user access token for the APIs you call

## Installation

From a checkout of this repository:

```bash
npm install
npm run build
```

## Usage

```typescript
import { OrderManagementClient } from "@ebay/order-management-nodejs-sdk";

const client = new OrderManagementClient({
  accessToken: process.env.EBAY_ACCESS_TOKEN,
});
```

The facade exposes `client.fulfillment`, `client.logistics`, `client.postOrderApi`, `client.graphql`. Pass the token at runtime. Do not commit it.

## Support

Questions and defects can be reported through this repository's issue tracker.

## License

This project is licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).
