# CRM Implementation Plan

## Objective
Create a centralized CRM integrated with WooCommerce to manage customer records, track orders and support communication workflows.

## Scope
**Included:** customer CRUD, WooCommerce customer/order import, order listing and status visibility, basic customer segments, personalized message preview, communication draft logging, dashboard metrics and tests.

**Deferred:** live email sending, full authentication and role management, webhook processing, scheduled campaigns, multi-store support and advanced customer journey automation.

## Architecture
Browser dashboard → Express REST API → SQLite CRM database. The WooCommerce adapter retrieves customer and order data from REST API v3. Communication templates and draft logs are stored locally.

## Data model
- Customers: local ID, WooCommerce ID, names, email, phone, location, spending, order count, notes.
- Orders: WooCommerce ID, customer link, order number, status, total, currency, date, payment method and raw payload.
- Communication templates: name, subject and body.
- Communication logs: customer, channel, subject, body, status and timestamp.
- Activity logs: event and details.

## Integration workflow
1. Configure WooCommerce REST API credentials server-side.
2. Test the connection.
3. Fetch up to 100 customers and orders.
4. Upsert customers by WooCommerce ID.
5. Link orders to imported customers.
6. Store order status and financial summary.
7. Display imported records in CRM dashboard.
8. Log communication drafts; sending is not enabled without an email provider and consent controls.

## Four-hour timeline
0:00–0:30 scope and schema; 0:30–1:15 database and customer APIs; 1:15–2:00 WooCommerce import; 2:00–2:40 order tracking and dashboard; 2:40–3:15 segments and communication drafts; 3:15–3:40 tests and validation; 3:40–4:00 documentation and demo recording.

## Acceptance criteria
- Create and search customer records.
- Reject duplicate email addresses.
- Import WooCommerce customers and orders when valid credentials are configured.
- Link imported orders to known customers.
- Display order status and total.
- Show rule-based customer segments.
- Preview personalized message templates and save draft logs.
- Automated tests pass.

## Risks and assumptions
The store must have REST API enabled and credentials with read permission. Customer email can be missing for guest orders; those orders remain unlinked. The MVP imports at most 100 records per endpoint call. No email is sent by the demo. API credentials and customer data must be protected.

## AI use
AI may assist with code scaffolding, documentation, test ideas and future personalized message drafting. Any generated customer-facing message must be reviewed by a human. Do not send automated marketing without valid consent.
