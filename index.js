const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>Proyecto desplegado correctamente</h1>
    <p>Este proyecto viene desde GitLab, se replica en GitHub y se despliega en Railway Luis Trejos.</p>
  `);
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    message: "API funcionando correctamente",
    platform: "Railway",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
