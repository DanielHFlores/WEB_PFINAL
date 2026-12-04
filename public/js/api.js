"use strict";

/**
 * Helper compartido para llamadas a la REST API de UniSchedule.
 * Adjunta automáticamente el token JWT en el header "x-auth".
 */

const API_BASE = "/api";

function getToken() {
  return localStorage.getItem("token");
}

function getCurrentUser() {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function saveSession(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

async function apiFetch(endpoint, options = {}) {
  const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
  const token = getToken();
  if (token) {
    headers["x-auth"] = token;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, Object.assign({}, options, { headers }));
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const msg = (data && data.error) ? data.error : (typeof data === "string" ? data : `Error ${response.status}`);
    const err = new Error(msg);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}
