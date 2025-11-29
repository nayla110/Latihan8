const express = require("express");
const app = express();
const PORT = 8001;

app.use(express.json());

// routes
const userRoutes = require("./routes/user.routes");
const productRoutes = require("./routes/products.routes");

// TIDAK perlu authBearer di sini
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World");
});

app.use((req, res) => {
  res.status(404).json({ message: "Route tidak ditemukan" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
