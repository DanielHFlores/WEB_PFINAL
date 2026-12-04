"use strict";

const mongoose = require("mongoose");

const prerrequisitoSchema = new mongoose.Schema(
  {
    idAsignatura: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asignatura",
      required: [true, "La asignatura destino es obligatoria"]
    },
    idPrerrequisito: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asignatura",
      required: [true, "La asignatura prerrequisito es obligatoria"]
    }
  },
  { timestamps: true }
);

// Evita duplicar la misma relación de seriación
prerrequisitoSchema.index({ idAsignatura: 1, idPrerrequisito: 1 }, { unique: true });

// Valida que una asignatura no sea su propio prerrequisito
prerrequisitoSchema.pre("validate", function (next) {
  if (
    this.idAsignatura &&
    this.idPrerrequisito &&
    this.idAsignatura.toString() === this.idPrerrequisito.toString()
  ) {
    return next(new Error("Una asignatura no puede ser su propio prerrequisito."));
  }
  next();
});

module.exports = mongoose.model("Prerrequisito", prerrequisitoSchema);
