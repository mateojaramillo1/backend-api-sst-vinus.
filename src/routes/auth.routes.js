const express = require("express");
const bcrypt = require("bcrypt");
const { getDb } = require("../db/mongo.client");

const router = express.Router();

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/register", async (req, res) => {
  try {
    const { fullName, email, vehicleType, role, password } = req.body || {};

    if (!fullName || !email || !vehicleType || !role || !password) {
      return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const corporateDomain = (process.env.CORPORATE_DOMAIN || "vinus.com.co").toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({ message: "Correo invalido" });
    }

    if (!normalizedEmail.endsWith(`@${corporateDomain}`)) {
      return res.status(400).json({ message: "Correo no corporativo" });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ message: "Contrasena demasiado corta" });
    }

    const db = await getDb();
    const users = db.collection("users");

    const existing = await users.findOne(
      { email: normalizedEmail },
      { projection: { _id: 1 } }
    );

    if (existing) {
      return res.status(409).json({ message: "Ya existe una cuenta con ese correo" });
    }

    const hash = await bcrypt.hash(String(password), 10);

    await users.insertOne({
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      vehicleType: String(vehicleType).trim(),
      role: String(role).trim(),
      passwordHash: hash,
      createdAt: new Date()
    });

    return res.status(201).json({ message: "Registro exitoso" });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ message: "Ya existe una cuenta con ese correo" });
    }
    console.error("Error en /register:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: "Correo y contrasena son obligatorios" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    const db = await getDb();
    const users = db.collection("users");

    const user = await users.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({ message: "Credenciales invalidas" });
    }

    const isMatch = await bcrypt.compare(String(password), user.passwordHash);

    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales invalidas" });
    }

    return res.status(200).json({
      message: "Login exitoso",
      user: {
        fullName: user.fullName,
        email: user.email,
        vehicleType: user.vehicleType,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Error en /login:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
});

module.exports = router;



