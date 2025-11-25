const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Routes (pasang sebelum listen)
const userRoutes = require("./routes/user.routes");
app.use("/api/users", userRoutes);

// Root test
app.get("/", (req, res) => {
  res.send("Hello, World");
});

// Optional: handler kalau route tidak ketemu
app.use((req, res) => {
  res.status(404).json({ message: "Route tidak ditemukan" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

