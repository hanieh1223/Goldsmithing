# Goldsmithing database

Database design files for the Goldsmithing React storefront.

## SQL files

- `erd-schema.sql`: the ERD-aligned schema matching the overall diagram created for this project. It includes users and roles, categories, products, product images, product specifications, addresses, carts, cart items, favorites, orders, order items, payments and reviews.
- `schema.sql`: the earlier extended schema, which models customers separately and includes inventory movement tracking.

**Important:** These are two alternative starting schemas. Do not import both into the same database because they define overlapping entities. For the ERD diagram version, use `erd-schema.sql`.

## Import the ERD version

Use MySQL 8.0+:

```bash
mysql -u YOUR_USER -p < database/erd-schema.sql
```

The script creates and selects the `goldsmithing` database. Back up any existing database before importing into an environment that already contains data.

## Relationships

- One category can contain multiple products; categories can also have a parent category.
- One product can have multiple images and specifications.
- One user can have multiple addresses, carts, orders and reviews.
- One cart contains multiple cart items.
- One order contains multiple order items and can have multiple payment attempts.
- Favorites connect users and products; each user can favorite a product once.
- A review belongs to one user and one product; a user can review a product once.

## Implementation notes

1. Monetary values are stored in **rial (IRR)**. Convert to toman only in the presentation layer.
2. Store password hashes only, never plain-text passwords. Hash passwords in the backend using a suitable password-hashing algorithm.
3. `order_items` stores a product-name snapshot and the unit price at purchase time so later product edits do not rewrite order history.
4. Calculate and validate prices, discounts, shipping and order totals on the server, not in React.
5. Create orders and order items in a database transaction. Update inventory atomically in the backend.
6. Verify payment callbacks server-side before marking an order as paid.
7. Keep database and payment-gateway credentials on the server; never expose them in the React bundle.

## Current project status

The current React application contains hard-coded sample products and categories. Its search, account, cart, checkout and payment controls are not yet connected to a backend or database. These SQL files define the database layer only; a backend API, authentication and authorization still need to be implemented before the storefront can persist customer and order data.
