const express = require("express");
const pool = require("../config/db");

const router = express.Router();

/* =========================
   ADMIN DASHBOARD
========================= */

router.get("/dashboard", async (req, res) => {
  try {
    const [[users]] = await pool.query(
      "SELECT COUNT(*) AS total FROM users"
    );

    const [[admins]] = await pool.query(
      "SELECT COUNT(*) AS total FROM users WHERE role = 'admin'"
    );

    const [[products]] = await pool.query(
      "SELECT COUNT(*) AS total FROM products"
    );

    const [[stock]] = await pool.query(
      "SELECT COALESCE(SUM(quantity), 0) AS total FROM products"
    );

    const [recentUsers] = await pool.query(`
      SELECT
        id,
        name,
        email,
        role,
        created_at
      FROM users
      ORDER BY created_at DESC
      LIMIT 5
    `);

    const [recentProducts] = await pool.query(`
      SELECT
        p.id,
        p.name,
        p.price,
        p.category,
        p.quantity,
        p.farmer_id,
        f.name AS farmer_name
      FROM products p
      LEFT JOIN farmers f
        ON p.farmer_id = f.id
      ORDER BY p.created_at DESC
      LIMIT 5
    `);

    res.json({
      totalUsers: users.total,
      totalAdmins: admins.total,
      totalProducts: products.total,
      totalStock: stock.total,
      recentUsers,
      recentProducts,
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      message: "Failed to load dashboard",
    });
  }
});

/* =========================
   ALL PRODUCTS
========================= */

router.get("/products", async (req, res) => {
  try {
    const [products] = await pool.query(`
      SELECT
        p.id,
        p.name,
        p.description,
        p.price,
        p.quantity,
        p.category,
        p.image,
        p.farmer_id,
        p.created_at,
        f.name AS farmer_name
      FROM products p
      LEFT JOIN farmers f
        ON p.farmer_id = f.id
      ORDER BY p.created_at DESC
    `);

    res.json(products);
  } catch (error) {
    console.error("Admin products error:", error);

    res.status(500).json({
      message: "Failed to load products",
    });
  }
});

// =========================
// ALL FARMERS
// =========================
router.get("/farmers", async (req, res) => {
  try {
    const [farmers] = await pool.query(`
      SELECT
        id,
        name,
        phone,
        email,
        location,
        description,
        image,
        created_at
      FROM farmers
      ORDER BY created_at DESC
    `);

    res.json(farmers);
  } catch (error) {
    console.error("Get farmers error:", error);

    res.status(500).json({
      message: "Failed to load farmers",
    });
  }
});

/* =========================
   GET ONE FARMER
========================= */

router.get("/farmers/:id", async (req, res) => {
  try {
    const [farmers] = await pool.query(
      `
      SELECT
        id,
        name,
        phone,
        email,
        location,
        description,
        image,
        created_at
      FROM farmers
      WHERE id = ?
      `,
      [req.params.id]
    );

    if (farmers.length === 0) {
      return res.status(404).json({
        message: "Farmer not found",
      });
    }

    res.json(farmers[0]);
  } catch (error) {
    console.error("Get farmer error:", error);

    res.status(500).json({
      message: "Failed to load farmer",
    });
  }
});

// =========================
// ADD FARMER
// =========================
router.post("/farmers", async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      location,
      description,
      image,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Farmer name is required",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO farmers
       (name, phone, email, location, description, image)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        phone || null,
        email || null,
        location || null,
        description || null,
        image || null,
      ]
    );

    const [farmers] = await pool.query(
      "SELECT * FROM farmers WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({
      message: "Farmer added successfully",
      farmer: farmers[0],
    });
  } catch (error) {
    console.error("Add farmer error:", error);

    res.status(500).json({
      message: "Failed to add farmer",
    });
  }
});
// =========================
// UPDATE FARMER
// =========================
router.put("/farmers/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      phone,
      email,
      location,
      description,
      image,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Farmer name is required",
      });
    }

    const [result] = await pool.query(
      `UPDATE farmers
       SET
         name = ?,
         phone = ?,
         email = ?,
         location = ?,
         description = ?,
         image = ?
       WHERE id = ?`,
      [
        name.trim(),
        phone || null,
        email || null,
        location || null,
        description || null,
        image || null,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Farmer not found",
      });
    }

    const [farmers] = await pool.query(
      "SELECT * FROM farmers WHERE id = ?",
      [id]
    );

    res.json({
      message: "Farmer updated successfully",
      farmer: farmers[0],
    });
  } catch (error) {
    console.error("Update farmer error:", error);

    res.status(500).json({
      message: "Failed to update farmer",
    });
  }
});
/* =========================
   DELETE FARMER
========================= */

router.delete("/farmers/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      "DELETE FROM farmers WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Farmer not found",
      });
    }

    res.json({
      message: "Farmer deleted successfully",
    });
  } catch (error) {
    console.error("Delete farmer error:", error);

    res.status(500).json({
      message: "Failed to delete farmer",
    });
  }
});

/* =========================
   FARMER PRODUCTS
========================= */

router.get("/farmers/:id/products", async (req, res) => {
  try {
    const [products] = await pool.query(
      `
      SELECT
        id,
        name,
        description,
        price,
        quantity,
        category,
        image,
        farmer_id,
        created_at
      FROM products
      WHERE farmer_id = ?
      ORDER BY created_at DESC
      `,
      [req.params.id]
    );

    res.json(products);
  } catch (error) {
    console.error("Farmer products error:", error);

    res.status(500).json({
      message: "Failed to load farmer products",
    });
  }
});

/* =========================
   ADMIN ORDERS
========================= */

router.get("/orders", async (req, res) => {
  try {
    const [orders] = await pool.query(`
      SELECT
        o.id,
        o.customer_id,
        o.total_amount,
        o.status,
        o.delivery_address,
        o.created_at,
        u.name AS customer_name,
        u.email AS customer_email
      FROM orders o
      LEFT JOIN users u
        ON o.customer_id = u.id
      ORDER BY o.created_at DESC
    `);

    res.json(orders);
  } catch (error) {
    console.error("Admin orders error:", error);

    res.status(500).json({
      message: "Failed to load orders",
    });
  }
});

/* =========================
   GET ONE ORDER DETAILS
========================= */

router.get("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [items] = await pool.query(
      `
      SELECT
        o.id AS order_id,
        o.customer_id,
        o.total_amount,
        o.status,
        o.delivery_address,
        o.created_at,
        u.name AS customer_name,
        u.email AS customer_email,
        oi.product_id,
        oi.quantity,
        oi.price,
        p.name AS product_name,
        f.name AS farmer_name
      FROM orders o
      LEFT JOIN users u
        ON o.customer_id = u.id
      LEFT JOIN order_items oi
        ON o.id = oi.order_id
      LEFT JOIN products p
        ON oi.product_id = p.id
      LEFT JOIN farmers f
        ON p.farmer_id = f.id
      WHERE o.id = ?
      ORDER BY oi.product_id
      `,
      [id]
    );

    if (items.length === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(items);
  } catch (error) {
    console.error("Get order details error:", error);

    res.status(500).json({
      message: "Failed to load order details",
    });
  }
});

/* =========================
   UPDATE ORDER STATUS
========================= */

router.put("/orders/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: "Order status is required",
      });
    }

    const [result] = await pool.query(
      `
      UPDATE orders
      SET status = ?
      WHERE id = ?
      `,
      [status, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json({
      message: "Order status updated successfully",
    });
  } catch (error) {
    console.error("Update order status error:", error);

    res.status(500).json({
      message: "Failed to update order status",
    });
  }
});

/* =========================
   ALL USERS
========================= */

router.get("/users", async (req, res) => {
  try {
    const [users] = await pool.query(`
      SELECT
        id,
        name,
        email,
        role,
        created_at
      FROM users
      ORDER BY created_at DESC
    `);

    res.json(users);
  } catch (error) {
    console.error("Get users error:", error);

    res.status(500).json({
      message: "Failed to load users",
    });
  }
});

module.exports = router;