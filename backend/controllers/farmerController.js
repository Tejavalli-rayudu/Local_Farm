const pool = require("../config/db");

const getFarmers = async (req, res) => {
  try {
    const [farmers] = await pool.query(`
      SELECT
        f.id,
        f.name,
        f.phone,
        f.email,
        f.location,
        f.description,
        f.created_at,
        COUNT(p.id) AS product_count
      FROM farmers f
      LEFT JOIN products p
        ON f.id = p.farmer_id
      GROUP BY
        f.id,
        f.name,
        f.phone,
        f.email,
        f.location,
        f.description,
        f.created_at
      ORDER BY f.id DESC
    `);

    res.json(farmers);
  } catch (error) {
    console.error("Get farmers error:", error);

    res.status(500).json({
      message: "Failed to fetch farmers",
    });
  }
};

const getFarmerById = async (req, res) => {
  try {
    const { id } = req.params;

    const [farmers] = await pool.query(
      "SELECT * FROM farmers WHERE id = ?",
      [id]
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
      message: "Failed to fetch farmer",
    });
  }
};

const createFarmer = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      location,
      description,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Farmer name is required",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO farmers
       (name, phone, email, location, description)
       VALUES (?, ?, ?, ?, ?)`,
      [
        name.trim(),
        phone || null,
        email || null,
        location || null,
        description || null,
      ]
    );

    res.status(201).json({
      message: "Farmer added successfully",
      farmerId: result.insertId,
    });
  } catch (error) {
    console.error("Create farmer error:", error);

    res.status(500).json({
      message: "Failed to add farmer",
    });
  }
};

const updateFarmer = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      phone,
      email,
      location,
      description,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Farmer name is required",
      });
    }

    const [result] = await pool.query(
      `UPDATE farmers
       SET name = ?,
           phone = ?,
           email = ?,
           location = ?,
           description = ?
       WHERE id = ?`,
      [
        name.trim(),
        phone || null,
        email || null,
        location || null,
        description || null,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Farmer not found",
      });
    }

    res.json({
      message: "Farmer updated successfully",
    });
  } catch (error) {
    console.error("Update farmer error:", error);

    res.status(500).json({
      message: "Failed to update farmer",
    });
  }
};

const deleteFarmer = async (req, res) => {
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
};

module.exports = {
  getFarmers,
  getFarmerById,
  createFarmer,
  updateFarmer,
  deleteFarmer,
};