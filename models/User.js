"use strict";

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true
    },
    apellidos: {
      type: String,
      required: [true, "Los apellidos son obligatorios"],
      trim: true
    },
    correo: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
      minlength: [8, "La contraseña debe tener al menos 8 caracteres"]
    },
    tipoUsuario: {
      type: String,
      enum: ["estudiante", "administrador"],
      default: "estudiante"
    },
    imagen: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

// Encripta la contraseña antes de guardar si fue creada o modificada
userSchema.pre("save", function (next) {
  if (!this.isModified("password")) return next();
  this.password = bcrypt.hashSync(this.password, 10);
  next();
});

// Genera token JWT validando la contraseña (mismo patrón visto en clase)
userSchema.methods.generateToken = function (passwordPlano) {
  const privateKey = process.env.TOKEN_KEY || "UniSchedule_ClaveSecreta_O2026";
  if (!bcrypt.compareSync(passwordPlano, this.password)) {
    return null;
  }
  const payload = {
    _id: this._id,
    correo: this.correo,
    nombre: this.nombre,
    apellidos: this.apellidos,
    tipoUsuario: this.tipoUsuario
  };
  return jwt.sign(payload, privateKey, { expiresIn: "4h" });
};

// Ocultar password al serializar a JSON
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);
