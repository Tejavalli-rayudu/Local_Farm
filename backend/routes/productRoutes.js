const express = require("express");
const pool = require("../config/db");

const router = express.Router();

/* =========================
   GET ALL PRODUCTS
========================= */

router.get("/", async (req, res) => {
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
        f.name AS farmer_name
      FROM products p
      LEFT JOIN farmers f
        ON p.farmer_id = f.id
      ORDER BY p.created_at DESC
    `);

    res.json(products);
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      message: "Failed to load products",
    });
  }
});

/* =========================
   ADD PRODUCT
========================= */

router.post("/", async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      quantity,
      category,
      image,
      farmer_id,
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      quantity === undefined ||
      !category ||
      !farmer_id
    ) {
      return res.status(400).json({
        message:
          "All product fields and farmer are required",
      });
    }

    /* Check farmer */

    const [farmer] = await pool.query(
      "SELECT id FROM farmers WHERE id = ?",
      [farmer_id]
    );

    if (farmer.length === 0) {
      return res.status(400).json({
        message: "Selected farmer not found",
      });
    }

    /* Insert product */

    const [result] = await pool.query(
      `
      INSERT INTO products
      (
        name,
        description,
        price,
        quantity,
        category,
        image,
        farmer_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        name,
        description,
        price,
        quantity,
        category,
        image || null,
        farmer_id,
      ]
    );

    /* Get inserted product */

    const [products] = await pool.query(
      `
      SELECT
        p.id,
        p.name,
        p.description,
        p.price,
        p.quantity,
        p.category,
        p.image,
        p.farmer_id,
        f.name AS farmer_name
      FROM products p
      LEFT JOIN farmers f
        ON p.farmer_id = f.id
      WHERE p.id = ?
      `,
      [result.insertId]
    );

    res.status(201).json({
      message: "Product added successfully",
      product: products[0],
    });
  } catch (error) {
    console.error("Add product error:", error);

    res.status(500).json({
      message: "Failed to add product",
    });
  }
});

/* =========================
   UPDATE PRODUCT
========================= */

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      price,
      quantity,
      category,
      image,
      farmer_id,
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      quantity === undefined ||
      !category ||
      !farmer_id
    ) {
      return res.status(400).json({
        message:
          "All product fields and farmer are required",
      });
    }

    /* Check farmer */

    const [farmer] = await pool.query(
      "SELECT id FROM farmers WHERE id = ?",
      [farmer_id]
    );

    if (farmer.length === 0) {
      return res.status(400).json({
        message: "Selected farmer not found",
      });
    }

    /* Update product */

    const [result] = await pool.query(
      `
      UPDATE products
      SET
        name = ?,
        description = ?,
        price = ?,
        quantity = ?,
        category = ?,
        image = ?,
        farmer_id = ?
      WHERE id = ?
      `,
      [
        name,
        description,
        price,
        quantity,
        category,
        image || null,
        farmer_id,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    /* Get updated product */

    const [products] = await pool.query(
      `
      SELECT
        p.id,
        p.name,
        p.description,
        p.price,
        p.quantity,
        p.category,
        p.image,
        p.farmer_id,
        f.name AS farmer_name
      FROM products p
      LEFT JOIN farmers f
        ON p.farmer_id = f.id
      WHERE p.id = ?
      `,
      [id]
    );

    res.json({
      message: "Product updated successfully",
      product: products[0],
    });
  } catch (error) {
    console.error(
      "Update product error:",
      error
    );

    res.status(500).json({
      message: "Failed to update product",
    });
  }
});

/* =========================
   DELETE PRODUCT
========================= */

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      "DELETE FROM products WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete product error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete product",
    });
  }
});

module.exports = router;