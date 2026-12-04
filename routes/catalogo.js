"use strict";

/**
 * MÓDULO 2 — DANIEL (Rama: feat/daniel-catalogo)
 * Responsabilidad: CRUD de Asignaturas y Ofertas Académicas (con filtros y paginado).
 */

const express = require("express");
const router = express.Router();
const Asignatura = require("../models/Asignatura");
const Oferta = require("../models/Oferta");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

// GET /api/asignaturas — Lectura base lista para pruebas del equipo (TODO Daniel: agregar filtros y paginación)
router.get("/asignaturas", async (req, res, next) => {
  try {
    const asignaturas = await Asignatura.find().sort({ clave: 1 });
    res.json(asignaturas);
  } catch (err) {
    next(err);
  }
});

// GET /api/ofertas — Lectura base lista para Constructor y Comparador (TODO Daniel: filtros por periodo/depto/profesor/día y paginado)
router.get("/ofertas", async (req, res, next) => {
  try {
    const ofertas = await Oferta.find().populate("idAsignatura");
    res.json(ofertas);
  } catch (err) {
    next(err);
  }
});

// TODO (Daniel): Completar CRUD de Asignaturas y Ofertas
// - GET /api/asignaturas/:idAsignatura
// - POST /api/asignaturas (Admin)
// - PUT /api/asignaturas/:idAsignatura (Admin)
// - DELETE /api/asignaturas/:idAsignatura (Admin)
// - GET /api/ofertas/:idOferta
// - POST /api/ofertas (Admin)
// - PUT /api/ofertas/:idOferta (Admin)
// - DELETE /api/ofertas/:idOferta (Admin)
router.post("/asignaturas", verifyToken, verifyAdmin, (req, res) => {
  res.status(501).json({ message: "TODO (Daniel): POST /api/asignaturas" });
});

module.exports = router;
