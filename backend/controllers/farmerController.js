const pool = require("../config/db");

// =====================================================
// GET ALL FARMERS
// GET /api/admin/farmers
// =====================================================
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
        f.image,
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
        f.image,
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

// =====================================================
// GET FARMER BY ID
// GET /api/admin/farmers/:id
// =====================================================
const getFarmerById = async (req, res) => {
  try {
    const { id } = req.params;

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

// =====================================================
// CREATE FARMER
// POST /api/admin/farmers
// =====================================================
const createFarmer = async (req, res) => {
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
      `
      INSERT INTO farmers
      (
        name,
        phone,
        email,
        location,
        description,
        image
      )
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        name.trim(),
        phone || null,
        email || null,
        location || null,
        description || null,
        image || null,
      ]
    );

    // Get the newly created farmer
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
      [result.insertId]
    );

    res.status(201).json({
      message: "Farmer added successfully",
      farmer: farmers[0],
    });
  } catch (error) {
    console.error("Create farmer error:", error);

    res.status(500).json({
      message: "Failed to add farmer",
    });
  }
};

// =====================================================
// UPDATE FARMER
// PUT /api/admin/farmers/:id
// =====================================================
const updateFarmer = async (req, res) => {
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
      `
      UPDATE farmers
      SET
        name = ?,
        phone = ?,
        email = ?,
        location = ?,
        description = ?,
        image = ?
      WHERE id = ?
      `,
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

    // Get updated farmer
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
};

// =====================================================
// DELETE FARMER
// DELETE /api/admin/farmers/:id
// =====================================================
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