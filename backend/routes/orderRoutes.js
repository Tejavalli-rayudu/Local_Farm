const express = require("express");
const pool = require("../config/db");

const router = express.Router();

/* CREATE ORDER */
router.post("/", async (req, res) => {
  const connection = await pool.getConnection();

  try {
    const {
      customer_id,
      delivery_address,
      items,
    } = req.body;

    if (
      !customer_id ||
      !delivery_address ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message:
          "Customer, address and cart items are required",
      });
    }

    await connection.beginTransaction();

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const [products] = await connection.query(
        `
        SELECT id, name, price, quantity
        FROM products
        WHERE id = ?
        FOR UPDATE
        `,
        [item.product_id]
      );

      if (products.length === 0) {
        throw new Error("Product not found");
      }

      const product = products[0];

      const quantity = Number(item.quantity);

      if (quantity <= 0) {
        throw new Error("Invalid quantity");
      }

      if (product.quantity < quantity) {
        throw new Error(
          `Only ${product.quantity} items available`
        );
      }

      const price = Number(product.price);

      totalAmount += price * quantity;

      orderItems.push({
        product_id: product.id,
        quantity,
        price,
      });
    }

    /* INSERT ORDER */
    const [orderResult] = await connection.query(
      `
      INSERT INTO orders
      (
        customer_id,
        total_amount,
        status,
        delivery_address
      )
      VALUES (?, ?, 'Pending', ?)
      `,
      [
        customer_id,
        totalAmount,
        delivery_address,
      ]
    );

    const orderId = orderResult.insertId;

    /* INSERT ORDER ITEMS + UPDATE STOCK */
    for (const item of orderItems) {
      await connection.query(
        `
        INSERT INTO order_items
        (
          order_id,
          product_id,
          quantity,
          price
        )
        VALUES (?, ?, ?, ?)
        `,
        [
          orderId,
          item.product_id,
          item.quantity,
          item.price,
        ]
      );

      await connection.query(
        `
        UPDATE products
        SET quantity = quantity - ?
        WHERE id = ?
        `,
        [
          item.quantity,
          item.product_id,
        ]
      );
    }

    await connection.commit();

    res.status(201).json({
      message: "Order placed successfully",
      order_id: orderId,
      total_amount: totalAmount,
    });
  } catch (error) {
    await connection.rollback();

    console.error("Create order error:", error);

    res.status(500).json({
      message:
        error.message || "Failed to place order",
    });
  } finally {
    connection.release();
  }
});

/* CUSTOMER ORDERS */
router.get(
  "/customer/:customerId",
  async (req, res) => {
    try {
      const { customerId } = req.params;

      const [orders] = await pool.query(
        `
        SELECT
          id,
          total_amount,
          status,
          delivery_address,
          created_at
        FROM orders
        WHERE customer_id = ?
        ORDER BY created_at DESC
        `,
        [customerId]
      );

      res.json(orders);
    } catch (error) {
      console.error(
        "Customer orders error:",
        error
      );

      res.status(500).json({
        message: "Failed to load orders",
      });
    }
  }
);

/* SINGLE ORDER DETAILS */
router.get(
  "/:orderId",
  async (req, res) => {
    try {
      const { orderId } = req.params;

      /* GET ORDER */
      const [orders] = await pool.query(
        `
        SELECT
          id,
          customer_id,
          total_amount,
          status,
          delivery_address,
          created_at
        FROM orders
        WHERE id = ?
        `,
        [orderId]
      );

      if (orders.length === 0) {
        return res.status(404).json({
          message: "Order not found",
        });
      }

      const order = orders[0];

      /* GET ORDER ITEMS */
      const [items] = await pool.query(
        `
        SELECT
          oi.id,
          oi.product_id,
          oi.quantity,
          oi.price,
          p.name
        FROM order_items oi
        LEFT JOIN products p
          ON oi.product_id = p.id
        WHERE oi.order_id = ?
        `,
        [orderId]
      );

      order.items = items;

      res.json(order);
    } catch (error) {
      console.error(
        "Order details error:",
        error
      );

      res.status(500).json({
        message:
          "Failed to load order details",
      });
    }
  }
);

module.exports = router;