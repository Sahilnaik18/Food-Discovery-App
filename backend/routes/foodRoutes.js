const express = require("express");
const router = express.Router();
const { getAllFoods, getFoodById, addFood } = require("../controllers/foodController");

router.get("/", getAllFoods);
router.get("/:id", getFoodById);
router.post("/", addFood);

module.exports = router;
