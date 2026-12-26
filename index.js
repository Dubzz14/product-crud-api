const express = require("express"); // Import express
const app = express();

app.use(express.json());

const PORT = 3001; // Port to use

// In-memory storage: clears when the server stops
const allProducts = [];
let nextId = 1;

const findIndexById = (id) => allProducts.findIndex((p) => p.id === Number(id));

const isValid = (p) =>
  typeof p.name === "string" && p.name.trim() !== "" &&
  Number.isFinite(p.price) && p.price >= 0 &&
  Number.isInteger(p.inStock) && p.inStock >= 0;

const invalid = "Send name (text), price (number) and inStock (whole number)";

// Create a product
app.post("/newProduct", (req, res) => {
  const { name, price, inStock } = req.body || {};
  const product = { id: nextId, name, price, inStock };
  if (!isValid(product)) return res.status(400).json({ message: invalid });

  nextId++;
  allProducts.push(product);
  return res.status(201).json({ message: "Product successfully created!", product });
});

// Get product by ID
app.get("/getById/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  return res.status(200).json({ product: allProducts[index] });
});

// Get all products
app.get("/allProducts", (req, res) => {
  return res.status(200).json({ message: "Products retrieved successfully", products: allProducts });
});

// Update a product
app.put("/updateProduct/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const old = allProducts[index];
  const { name = old.name, price = old.price, inStock = old.inStock } = req.body || {};
  const product = { id: old.id, name, price, inStock };
  if (!isValid(product)) return res.status(400).json({ message: invalid });

  allProducts[index] = product;
  return res.status(200).json({ message: "Product updated successfully", product });
});

// Delete a product
app.delete("/deleteProduct/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const [product] = allProducts.splice(index, 1);
  return res.status(200).json({ message: "Product deleted successfully", product });
});

app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`);
});
