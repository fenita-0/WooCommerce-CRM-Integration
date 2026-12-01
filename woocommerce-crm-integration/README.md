# Commerce CRM — WooCommerce Integration

A hackathon MVP demonstrating customer data management, order tracking and communication workflows using WooCommerce REST API v3.

## Included
- Responsive CRM dashboard
- Customer CRUD and search
- WooCommerce customer and order import
- Order list and status tracking
- Rule-based customer segments
- Personalized communication preview and draft logging
- WooCommerce connection test
- SQLite persistence and basic tests

## Run
Requires Node.js 20+ and a WooCommerce store with REST API credentials for live import.

```bash
npm install
cp .env.example .env
# Add your WooCommerce store URL and REST API credentials to .env
npm start
```
Open http://localhost:3000.

## WooCommerce credentials
In WordPress, go to WooCommerce → Settings → Advanced → REST API. Create a Read/Write key for a dedicated integration user. Keep credentials in `.env`, never in frontend code or Git.

## API endpoints
- GET `/api/health`
- GET `/api/dashboard`
- GET/POST `/api/customers`
- GET/PUT/DELETE `/api/customers/:id`
- GET `/api/orders`
- GET `/api/segments`
- GET/POST `/api/templates`
- POST `/api/communications/preview`
- POST `/api/communications/log`
- POST `/api/woo/test`
- POST `/api/woo/import`

## Important limitations
This is a functional MVP, not production-ready software. It imports the first 100 customers and orders per API request; add pagination for larger stores. It does not send emails: communication is saved as a draft until a provider, consent validation and unsubscribe workflow are configured. It does not include full JWT login, role-based permissions, scheduled automation, webhook ingestion or two-way conflict resolution. Do not expose publicly without adding these controls. Demo records should be clearly labelled.
