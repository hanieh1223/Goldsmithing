# Goldsmithing API

Node.js + Express API for the React storefront. MySQL credentials stay on the server.

## Setup
1. Install MySQL 8 and import the canonical schema from the repository root:
   `mysql -u root -p < database/erd-schema.sql`
2. In this directory run `npm install`.
3. Copy `.env.example` to `.env` and set your local MySQL credentials and a long random JWT secret.
4. Run `npm run dev`. API defaults to `http://localhost:4000`.

## Endpoints
- `GET /api/health`
- `GET /api/categories`
- `GET /api/products` and `GET /api/products/:id`
- `POST /api/auth/register` and `POST /api/auth/login`
- `POST /api/contact`
- `POST /api/orders` (Bearer token; creates order, item snapshots and inventory movements in a transaction)

The React client helper is `src/services/api.js`; set `VITE_API_URL` if the API is hosted elsewhere.

## Important
This is an API foundation, not a deployed service. Configure secrets locally, test endpoints, add rate limiting/production HTTPS, and integrate a payment gateway with verified server callbacks before accepting real payments. The current storefront still needs its screens wired to these endpoints.
