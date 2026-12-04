"use strict";

/**
 * MÓDULO 3 — JOSUÉ (Rama: feat/josue-constructor)
 * Responsabilidad: CRUD de Prerrequisitos (seriación), Historial Académico y validación de requisitos.
 */

const express = require("express");
const router = express.Router();
const Prerrequisito = require("../models/Prerrequisito");
const Historial = require("../models/Historial");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

// GET /api/prerrequisitos — Lectura base para catálogo y admin
router.get("/prerrequisitos", async (req, res, next) => {
  try {
    const lista = await Prerrequisito.find()
      .populate("idAsignatura")
      .populate("idPrerrequisito");
    res.json(lista);
  } catch (err) {
    next(err);
  }
});

// TODO (Josué): Completar endpoints de Seriación e Historial Académico
// - GET /api/asignaturas/:idAsignatura/prerrequisitos
// - POST /api/asignaturas/:idAsignatura/prerrequisitos (Admin)
// - DELETE /api/prerrequisitos/:idAsignatura/:idPrerrequisito (Admin)
// - GET /api/usuarios/:idUsuario/historial (Autenticado)
// - POST /api/usuarios/:idUsuario/historial (Autenticado)
// - DELETE /api/usuarios/:idUsuario/historial/:idAsignatura (Autenticado)
router.get("/usuarios/:idUsuario/historial", verifyToken, async (req, res, next) => {
  try {
    const historial = await Historial.find({ idUsuario: req.params.idUsuario }).populate("idAsignatura");
    res.json(historial);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
