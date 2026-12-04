# Goldsmithing database

Canonical database for the Goldsmithing React jewelry storefront and its current API.

## Canonical SQL

- `goldsmithing-final.sql`: **recommended final schema for a fresh WAMP/MySQL installation**. It creates 16 InnoDB tables, explicit primary/foreign keys, indexes, validation constraints, gold-specific product fields, order snapshots, payment attempts, inventory history, contact messages and blog posts.
- `erd-schema.sql`: previous ERD-aligned schema retained for reference.
- `schema.sql`: older alternative schema using a separate `customers` model. Do not import it together with the `users`-based schema.
- `erd.svg` and `erd.mmd`: earlier ERD diagram assets; update the diagram from the final SQL before using it as the final academic ERD.

## Import in WAMP / phpMyAdmin

1. Start Apache and MySQL in WampServer.
2. Open phpMyAdmin.
3. If a database named `goldsmithing` already contains important data, export a backup first.
4. Open the Import tab and select `goldsmithing-final.sql`.
5. Run the import. The script creates/selects the `goldsmithing` database.
6. Confirm that 16 tables appear and that the tables use InnoDB.
7. Open Designer to view the foreign-key relationships.

The script targets MySQL 8.0.16+ (or a compatible recent MariaDB release with CHECK constraints and JSON support).

## Main relationships

- One category can contain many products and child categories.
- One product has many images, specifications and inventory movements.
- One user has many addresses, carts, orders and reviews.
- One cart has many cart items; cart items connect carts to products.
- One order has many order items and payment attempts.
- Favorites connect users and products with a composite primary key.
- Contact messages and blog posts can optionally reference a user.

## Jewelry-specific data design

- Products include karat, weight in grams, gold price per gram, making fee, seller profit, tax and final price.
- Order items keep product name, SKU, karat, weight and unit-price snapshots so later product edits do not rewrite order history.
- All monetary values are stored in IRR (rial); convert to toman only in the presentation layer.
- Store password hashes only, never plain-text passwords.
- Validate prices, stock, discounts, totals and payment callbacks on the server.
- Create orders and decrement inventory in a database transaction.
- Never expose database credentials or payment secrets in the React bundle.

## API compatibility

The current `server/src/index.js` uses the `users`, `categories`, `products`, `addresses`, `orders`, `order_items`, `payments`, `inventory_movements` and `contact_messages` table/column names supplied by the final schema. React communicates with MySQL through the server API, never directly.
