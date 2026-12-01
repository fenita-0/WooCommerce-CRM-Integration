# Technical Documentation

## Components
- `public/index.html`: responsive dashboard and CRM views.
- `src/server.js`: Express API, validation, customer/order routes and import orchestration.
- `src/db.js`: SQLite schema.
- `src/woo.js`: WooCommerce REST API client.
- `tests/segments.test.js`: rule-based segment tests.

## Import behavior
The import endpoint fetches up to 100 customers and 100 orders. Customers are upserted by WooCommerce customer ID. Orders are upserted by WooCommerce order ID and linked to a locally imported customer when possible. Guest orders may not have a linked customer.

## Communication behavior
The UI creates a personalized preview using first name, last name and email placeholders, then saves the content as a draft. It does not send email. Connect an email provider and implement consent checks, unsubscribe management, bounce handling and delivery tracking before enabling sending.

## Tests
Run `npm test`. Tests validate deterministic segmentation rules. Add API integration tests with mocked WooCommerce responses before production deployment.

## Production hardening
Add JWT authentication, role-based access, CSRF protection where applicable, rate limiting, encrypted secrets, pagination, webhook signature verification, idempotency, retries, audit policies, backups and observability.
