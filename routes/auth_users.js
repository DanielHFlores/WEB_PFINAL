"use strict";

/**
 * MÓDULO 1 — NATHALIE (Rama: feat/nathalie-usuarios)
 * Responsabilidad: Login/Logout JWT, Registro, Perfil y CRUD Admin de Usuarios.
 */

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

// POST /api/login — Base funcional para que todo el equipo pueda autenticarse desde el Día 1
router.post("/login", async (req, res, next) => {
  try {
    const { correo, password } = req.body;
    if (!correo || !password) {
      return res.status(400).json({ error: "Correo y contraseña requeridos" });
    }

    const user = await User.findOne({ correo: correo.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const token = user.generateToken(password);
    if (!token) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    res.json({ token, user });
  } catch (err) {
    next(err);
  }
});

// POST /api/logout
router.post("/logout", verifyToken, (req, res) => {
  res.json({ ok: true, message: "Sesión cerrada correctamente" });
});

// TODO (Nathalie): Completar CRUD de Usuarios
// - POST /api/usuarios (registro de estudiante con validaciones)
// - GET /api/usuarios (solo Admin, con búsqueda y paginación)
// - GET /api/usuarios/:idUsuario (propio o Admin)
// - PUT /api/usuarios/:idUsuario (actualizar perfil propio o cambiar rol si es Admin)
// - DELETE /api/usuarios/:idUsuario (solo Admin)
router.get("/usuarios", verifyToken, verifyAdmin, (req, res) => {
  res.status(501).json({ message: "TODO (Nathalie): GET /api/usuarios" });
});

module.exports = router;
