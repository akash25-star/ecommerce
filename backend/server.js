 
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = 5000;
const SECRET_KEY = "mysecretkey";

app.use(cors());
app.use(bodyParser.json());

// In-memory storage
let users = [];
let carts = {};

// Static product list
const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Headphones", price: 100 },
];

// Middleware to verify JWT
function authenticateToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ message: "Token required" });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

// Register
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 8);
  users.push({ username, password: hashedPassword });
  res.json({ message: "User registered successfully" });
});

// Login
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).json({ message: "User not found" });

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword)
    return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign({ username }, SECRET_KEY);
  res.json({ token });
});

// Get products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get cart
app.get("/api/cart", authenticateToken, (req, res) => {
  const username = req.user.username;
  res.json(carts[username] || []);
});

// Add to cart
app.post("/api/cart", authenticateToken, (req, res) => {
  const username = req.user.username;
  const product = req.body.product;

  if (!carts[username]) carts[username] = [];
  carts[username].push(product);

  res.json({ message: "Added to cart" });
});

// Remove from cart
app.delete("/api/cart/:id", authenticateToken, (req, res) => {
  const username = req.user.username;
  const productId = parseInt(req.params.id);

  carts[username] = (carts[username] || []).filter(
    item => item.id !== productId
  );

  res.json({ message: "Removed from cart" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));