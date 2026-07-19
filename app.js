const express = require("express");
const path = require("path");

const app = express();

// Archivos 
app.use(express.static(path.join(__dirname, "public")));

// Página principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "vistas", "index.html"));
});

// Instalación
app.get("/instalacion", (req, res) => {
    res.sendFile(path.join(__dirname, "vistas", "instalacion.html"));
});

// Estados
app.get("/estados", (req, res) => {
    res.sendFile(path.join(__dirname, "vistas", "estados.html"));
});

// Ejemplos
app.get("/ejemplos", (req, res) => {
    res.sendFile(path.join(__dirname, "vistas", "ejemplos.html"));
});

// PATH
app.get("/path", (req, res) => {
    res.sendFile(path.join(__dirname, "vistas", "path.html"));
});

app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});