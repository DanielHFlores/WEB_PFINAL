"use strict";

const mongoose = require("mongoose");

const asignaturaSchema = new mongoose.Schema(
  {
    clave: {
      type: String,
      required: [true, "La clave de asignatura es obligatoria"],
      unique: true,
      uppercase: true,
      trim: true
    },
    nombre: {
      type: String,
      required: [true, "El nombre de la asignatura es obligatorio"],
      trim: true
    },
    creditos: {
      type: Number,
      required: [true, "Los créditos son obligatorios"],
      min: [1, "Mínimo 1 crédito"],
      max: [20, "Máximo 20 créditos"]
    },
    departamento: {
      type: String,
      required: [true, "El departamento es obligatorio"],
      trim: true,
      default: "Ingeniería de Sistemas"
    },
    descripcion: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Asignatura", asignaturaSchema);
