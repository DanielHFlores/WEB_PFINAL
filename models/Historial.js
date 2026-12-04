"use strict";

const mongoose = require("mongoose");

const historialSchema = new mongoose.Schema(
  {
    idUsuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    idAsignatura: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asignatura",
      required: true
    },
    fechaRegistro: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Evita registrar dos veces la misma materia aprobada para un mismo estudiante
historialSchema.index({ idUsuario: 1, idAsignatura: 1 }, { unique: true });

module.exports = mongoose.model("Historial", historialSchema);
