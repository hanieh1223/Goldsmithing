# Goldsmithing database

This folder contains the initial relational database design for the Goldsmithing React storefront.

## Files
- `schema.sql`: MySQL 8.0+ schema, using InnoDB and utf8mb4.

## Current implementation vs. planned backend
The current React app (`src/App.jsx`) contains four hard-coded sample products and four hard-coded categories. The product filters are client-side only. Search, account, cart, checkout, order tracking and payment are currently visual controls/placeholders; they do not call an API or persist data.

The schema therefore separates:
- Existing catalogue concepts: `categories`, `products`, `product_images`.
- Gold-specific product details: `gold_karat`, `weight_gram`, and price fields.
- Store operations to implement in a backend: customers, addresses, carts, cart items, favorites, orders, order items, payments and inventory movements.

## Import
Create a MySQL database by running the script in a MySQL 8.0+ client:

```bash
mysql -u YOUR_USER -p < database/schema.sql
```

The script creates and selects the `goldsmithing` database. Back up any existing database before running migrations against a live environment.

## Important implementation rules
1. The schema stores monetary values in **rial (IRR)**. Convert to toman only in the presentation layer; do not mix units in the database.
2. Store password hashes only (never plain-text passwords). Use a secure password-hashing function in the backend.
3. When creating an order, copy product name, SKU, gold purity, weight and unit price into `order_items`. This preserves the purchased details even if the product is later edited.
4. Calculate and validate totals on the server, not in React.
5. Create the order, order items, inventory movements and stock updates in a database transaction. Do not rely on a browser-side button to change stock.
6. Verify payment callbacks server-side with the payment gateway before marking an order as paid.
7. Keep gateway credentials and database credentials on the server; never expose them in the React bundle.

## Main relationships
- One category can contain many products; categories may have a parent category.
- One product can have multiple images and inventory movements.
- One customer can have multiple addresses, carts, orders and favorites.
- One cart contains many cart items; one order contains many order items.
- One order can have multiple payment attempts.

## Scope note
This is a database foundation, not a completed backend. The current repository has no API server or database connection yet. The next implementation step is to add a backend (for example, Node.js/Express) with validation, authentication, authorization and API endpoints, then connect the React app to those endpoints.
