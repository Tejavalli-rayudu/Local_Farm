const express = require("express");

const {
  getFarmers,
  getFarmerById,
  createFarmer,
  updateFarmer,
  deleteFarmer,
} = require("../controllers/farmerController");

const router = express.Router();

router.get("/", getFarmers);

router.get("/:id", getFarmerById);

router.post("/", createFarmer);

router.put("/:id", updateFarmer);

router.delete("/:id", deleteFarmer);

module.exports = router;