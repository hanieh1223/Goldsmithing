# Goldsmithing database

Canonical database for the Goldsmithing React jewelry storefront.

## Files
- `erd-schema.sql`: **canonical MySQL 8 schema**. Includes users/roles, categories, products, images/specifications, addresses, carts/items, favorites, orders/items, payments, reviews, inventory movements, contact messages and blog posts.
- `erd.svg`: visual ERD overview for the academic report.
- `erd.mmd`: editable Mermaid ER diagram source.
- `schema.sql`: legacy alternative schema with a separate `customers` model. Do **not** import it together with `erd-schema.sql`.

## Import
Use MySQL 8.0+:

```bash
mysql -u YOUR_USER -p < database/erd-schema.sql
```

The script creates and selects `goldsmithing`. Back up any existing database before importing. Then optionally load the sample catalogue with `mysql -u YOUR_USER -p < database/seed.sql`.

## Main relationships
- One category can contain many products and can have child categories.
- One product has many images, specifications and inventory movements.
- One user has many addresses, carts, orders and reviews.
- One cart has many cart items; cart items connect carts to products.
- One order has many order items and payment attempts.
- Favorites connect users and products with a composite primary key.
- Reviews connect users and products; one user can review a product once.
- Contact messages optionally belong to a user; blog posts optionally record their author.

## Design rules
- Monetary columns use IRR (rial); convert to toman only in the presentation layer.
- Store password hashes only, never plain-text passwords.
- Order items keep product-name and unit-price snapshots for historical accuracy.
- Validate prices, stock, discounts, totals and payment callbacks on the server.
- Create orders and decrement inventory in a database transaction.
- Never expose database credentials or payment secrets in the React bundle.

## React connection status
The current React UI still contains hard-coded sample product data and in-memory cart/auth state. The SQL schema is ready, but a Node/Express API, environment configuration, database instance and frontend API integration are required for persistent live operation. React must communicate with MySQL through that server API, never directly.
