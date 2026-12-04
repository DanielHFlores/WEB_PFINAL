"use strict";

/**
 * MÓDULO 4 — JESÚS (Rama: feat/jesus-horarios)
 * Responsabilidad: CRUD de Horarios del estudiante, detección de cruces y métricas del Comparador.
 */

const express = require("express");
const router = express.Router();
const Horario = require("../models/Horario");
const { verifyToken } = require("../middleware/auth");

// GET /api/horarios — Lista los horarios del estudiante autenticado
router.get("/horarios", verifyToken, async (req, res, next) => {
  try {
    const horarios = await Horario.find({ idUsuario: req.userInfo._id })
      .populate({
        path: "ofertas",
        populate: { path: "idAsignatura" }
      })
      .sort({ updatedAt: -1 });
    res.json(horarios);
  } catch (err) {
    next(err);
  }
});

// TODO (Jesús): Completar CRUD de Horarios + detección de cruces + métricas comparativas
// - POST /api/horarios (crear / clonar horario validando prerrequisitos y cruces)
// - GET /api/horarios/:idHorario (detalle + métricas)
// - PUT /api/horarios/:idHorario (actualizar nombre, etiqueta, ofertas)
// - DELETE /api/horarios/:idHorario (eliminar horario)

module.exports = router;
