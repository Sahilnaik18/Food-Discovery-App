const express = require("express");
const cors = require("cors");
const foodRoutes = require("./routes/foodRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/foods", foodRoutes);

// Health check
app.get("/", (req, res) => res.json({ message: "Local Food Discovery API is running 🍽️" }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
