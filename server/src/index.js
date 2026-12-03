import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "goldsmithing",
  waitForConnections: true,
  connectionLimit: 10,
  charset: "utf8mb4"
});

const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

function auth(required = true) {
  return (req, res, next) => {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token) return required ? res.status(401).json({ message: "ورود لازم است." }) : next();
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
      next();
    } catch {
      return res.status(401).json({ message: "نشست معتبر نیست." });
    }
  };
}

app.get("/api/health", asyncRoute(async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ status: "ok", database: "connected" });
}));

app.get("/api/categories", asyncRoute(async (_req, res) => {
  const [rows] = await pool.query(
    "SELECT id, parent_id AS parentId, name AS title, slug, image_url AS image, description FROM categories ORDER BY name"
  );
  res.json(rows);
}));

app.get("/api/products", asyncRoute(async (req, res) => {
  const conditions = ["p.is_active = 1"];
  const values = [];
  if (req.query.category) { conditions.push("c.slug = ?"); values.push(req.query.category); }
  if (req.query.q) { conditions.push("p.name LIKE ?"); values.push(`%${req.query.q}%`); }
  const [rows] = await pool.query(
    `SELECT p.id, p.name AS title, p.slug, p.description, p.price_irr AS price,
            ROUND(COALESCE(p.discount_price_irr, p.price_irr) / 10) AS price, p.stock, c.name AS category,
            (SELECT pi.image_url FROM product_images pi WHERE pi.product_id=p.id ORDER BY pi.is_main DESC, pi.sort_order LIMIT 1) AS image
     FROM products p LEFT JOIN categories c ON c.id=p.category_id
     WHERE ${conditions.join(" AND ")} ORDER BY p.created_at DESC`,
    values
  );
  res.json(rows);
}));

app.get("/api/products/:id", asyncRoute(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT p.id, p.name AS title, p.slug, p.description, p.price_irr AS price,
            ROUND(COALESCE(p.discount_price_irr, p.price_irr) / 10) AS price, p.stock, c.name AS category
     FROM products p LEFT JOIN categories c ON c.id=p.category_id
     WHERE p.id=? AND p.is_active=1 LIMIT 1`, [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ message: "محصول پیدا نشد." });
  const [images] = await pool.query(
    "SELECT image_url AS image, is_main AS isMain FROM product_images WHERE product_id=? ORDER BY is_main DESC, sort_order",
    [req.params.id]
  );
  res.json({ ...rows[0], images });
}));

app.post("/api/auth/register", asyncRoute(async (req, res) => {
  const { fullName, phone, email, password } = req.body;
  if (!fullName || !phone || !password || password.length < 8)
    return res.status(400).json({ message: "نام، تلفن و رمز حداقل ۸ کاراکتری لازم است." });
  const passwordHash = await bcrypt.hash(password, 12);
  const [result] = await pool.execute(
    "INSERT INTO users (full_name, phone, email, password_hash, role) VALUES (?, ?, ?, ?, 'customer')",
    [fullName, phone, email || null, passwordHash]
  );
  const token = jwt.sign({ id: result.insertId, role: "customer" }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.status(201).json({ token, user: { id: result.insertId, fullName, phone, role: "customer" } });
}));

app.post("/api/auth/login", asyncRoute(async (req, res) => {
  const { phone, password } = req.body;
  const [rows] = await pool.execute(
    "SELECT id, full_name, phone, password_hash, role FROM users WHERE phone=? AND is_active=1 LIMIT 1", [phone]
  );
  if (!rows.length || !(await bcrypt.compare(password || "", rows[0].password_hash)))
    return res.status(401).json({ message: "شماره موبایل یا رمز عبور نادرست است." });
  const user = rows[0];
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: { id: user.id, fullName: user.full_name, phone: user.phone, role: user.role } });
}));

app.post("/api/contact", auth(false), asyncRoute(async (req, res) => {
  const { fullName, phone, email, subject, message } = req.body;
  if (!fullName || !phone || !message)
    return res.status(400).json({ message: "نام، شماره تماس و پیام الزامی است." });
  const [result] = await pool.execute(
    "INSERT INTO contact_messages (user_id, full_name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?, ?)",
    [req.user?.id || null, fullName, phone, email || null, subject || null, message]
  );
  res.status(201).json({ id: result.insertId, message: "پیام ثبت شد." });
}));

app.post("/api/orders", auth(), asyncRoute(async (req, res) => {
  const { addressId, items } = req.body;
  if (!addressId || !Array.isArray(items) || !items.length)
    return res.status(400).json({ message: "آدرس و اقلام سفارش الزامی است." });
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [addresses] = await connection.execute(
      "SELECT * FROM addresses WHERE id=? AND user_id=? FOR UPDATE", [addressId, req.user.id]
    );
    if (!addresses.length) throw Object.assign(new Error("آدرس معتبر نیست."), { status: 400 });
    const normalized = [];
    let subtotal = 0;
    for (const item of items) {
      const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
      const [products] = await connection.execute(
        "SELECT id, name, price_irr, discount_price_irr, stock FROM products WHERE id=? AND is_active=1 FOR UPDATE",
        [item.productId]
      );
      if (!products.length || products[0].stock < quantity)
        throw Object.assign(new Error("محصول ناموجود است یا موجودی کافی ندارد."), { status: 409 });
      const p = products[0];
      const unit = Number(p.discount_price_irr ?? p.price_irr);
      subtotal += unit * quantity;
      normalized.push({ ...p, quantity, unit });
    }
    const orderNumber = `RZ${Date.now()}`;\n    const [order] = await connection.execute(
      "INSERT INTO orders (user_id, order_number, status, subtotal_irr, shipping_cost_irr, discount_irr, total_amount_irr, shipping_address_id, shipping_address_snapshot) VALUES (?, ?, 'pending', ?, 0, 0, ?, ?, ?)",
      [req.user.id, orderNumber, subtotal, subtotal, addressId, JSON.stringify(addresses[0])]
    );
    for (const p of normalized) {
      await connection.execute(
        "INSERT INTO order_items (order_id, product_id, product_name_snapshot, quantity, unit_price_irr, total_price_irr) VALUES (?, ?, ?, ?, ?, ?)",
        [order.insertId, p.id, p.name, p.quantity, p.unit, p.unit * p.quantity]
      );
      await connection.execute("UPDATE products SET stock=stock-? WHERE id=?", [p.quantity, p.id]);
      await connection.execute(
        "INSERT INTO inventory_movements (product_id, movement_type, quantity_change, reference_type, reference_id) VALUES (?, 'sale', ?, 'order', ?)",
        [p.id, -p.quantity, order.insertId]
      );
    }
    await connection.commit();
    res.status(201).json({ orderId: order.insertId, orderNumber, totalIrr: subtotal });
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}));

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: error.status ? error.message : "خطای داخلی سرور." });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`Goldsmithing API listening on http://localhost:${port}`));
