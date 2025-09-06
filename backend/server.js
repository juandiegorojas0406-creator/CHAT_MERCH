const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000; // 👈 puedes cambiarlo al que quieras

// Servir archivos estáticos desde "frontend"
app.use(express.static(path.join(__dirname, "../frontend")));

// Ruta principal (sirve index.html)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
