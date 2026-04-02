const foods = require("../data/foods");
const { v4: uuidv4 } = require("uuid");

// GET /api/foods
const getAllFoods = (req, res) => {
  res.json(foods);
};

// GET /api/foods/:id
const getFoodById = (req, res) => {
  const food = foods.find((f) => f.id === req.params.id);
  if (!food) return res.status(404).json({ error: "Food item not found" });
  res.json(food);
};

// POST /api/foods
const addFood = (req, res) => {
  const { name, description, priceRange, rating, image, latitude, longitude, addedBy } = req.body;

  // Validate required fields
  if (!name || !description || !priceRange || !rating || !latitude || !longitude || !addedBy) {
    return res.status(400).json({ error: "Missing required fields: name, description, priceRange, rating, latitude, longitude, addedBy" });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be between 1 and 5" });
  }

  const newFood = {
    id: uuidv4(),
    name,
    description,
    priceRange,
    rating: parseFloat(rating),
    image: image || "https://via.placeholder.com/400x200?text=No+Image",
    latitude: parseFloat(latitude),
    longitude: parseFloat(longitude),
    addedBy,
    createdAt: new Date().toISOString(),
  };

  foods.push(newFood);
  res.status(201).json(newFood);
};

module.exports = { getAllFoods, getFoodById, addFood };
