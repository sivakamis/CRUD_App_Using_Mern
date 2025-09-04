
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//create express app
const app = express();
app.use(express.json());
app.use(cors());

//Database Connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("BIT MongoDB Connected"))
.catch(err => console.log("Connection error ", err));

//Schema + Model
const Person = mongoose.model(
  "Person",
  new mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    email: String,
    address: String,
    year: Number
  }),
  "students"
);

//Read Route
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({error: e.message });
  }
});

//Create Route
app.post("/", async (req, res) => {
  try {
    const people = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
      department: req.body.department,
      email: req.body.email,
      address: req.body.address,
      year: Number(req.body.year)
    });
    res.status(201).json(people);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

//Update Route
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        department: req.body.department,
        email: req.body.email,
        address: req.body.address,
        year: Number(req.body.year)
      },
      { new: true }
    );
    if (!updated) return res.status(400).json({ error: "not found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ✅ Delete Route
app.delete("/:id", async (req, res) => {
  try {
    await Person.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

//Start Server
app.listen(4000, () => console.log("Server running on http://localhost:4000"));