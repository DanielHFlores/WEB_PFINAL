"use strict";

const jwt = require("jsonwebtoken");

function getTokenFromRequest(req) {
  const xAuth = req.get("x-auth");
  if (xAuth) return xAuth;

  const authHeader = req.get("Authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  return null;
}

function verifyToken(req, res, next) {
  const token = getTokenFromRequest(req);
  if (!token) {
    return res.status(401).json({ error: "Token de autenticación requerido" });
  }

  const privateKey = process.env.TOKEN_KEY || "UniSchedule_ClaveSecreta_O2026";
  jwt.verify(token, privateKey, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: "Token inválido o expirado" });
    }
    req.userInfo = decoded;
    return next();
  });
}

function verifyAdmin(req, res, next) {
  if (!req.userInfo || req.userInfo.tipoUsuario !== "administrador") {
    return res.status(403).json({
      error: "Acceso denegado: se requieren privilegios de administrador"
    });
  }
  return next();
}

module.exports = { verifyToken, verifyAdmin };
