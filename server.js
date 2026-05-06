const express = require("express");
const mongoose = require("mongoose");
const Food = require("./models/Food");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/foodDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


app.post("/foods", async (req, res) => {
  try {
    const food = new Food(req.body);
    await food.save();
    res.status(201).json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.get("/foods", async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
});
app.get("/foods/:id", async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ error: "Food not found" });
    res.json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put("/foods/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!food) return res.status(404).json({ error: "Food not found" });
    res.json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.delete("/foods/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ error: "Food not found" });
    res.json({ message: "Food deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.get("/foods/available", async (req, res) => {
  const foods = await Food.find({ isAvailable: true });
  res.json(foods);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
