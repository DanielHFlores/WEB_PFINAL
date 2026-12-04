"use strict";

/**
 * Renderiza el Navbar de UniSchedule según sesión y rol (público, estudiante o administrador).
 * Uso en cualquier HTML: <div id="navbar-container"></div> + renderNavbar("inicio")
 */

function renderNavbar(activePage) {
  const container = document.getElementById("navbar-container");
  if (!container) return;

  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  const isAdmin = user && user.tipoUsuario === "administrador";

  let navLinks = "";
  if (isAdmin) {
    navLinks = `
      <li class="nav-item"><a class="nav-link ${activePage === "admin_asignaturas" ? "active fw-semibold text-primary" : ""}" href="/admin_asignaturas.html">Asignaturas</a></li>
      <li class="nav-item"><a class="nav-link ${activePage === "admin_ofertas" ? "active fw-semibold text-primary" : ""}" href="/admin_ofertas.html">Oferta Académica</a></li>
      <li class="nav-item"><a class="nav-link ${activePage === "admin_prerrequisitos" ? "active fw-semibold text-primary" : ""}" href="/admin_prerrequisitos.html">Prerrequisitos / Seriación</a></li>
      <li class="nav-item"><a class="nav-link ${activePage === "admin_usuarios" ? "active fw-semibold text-primary" : ""}" href="/admin_usuarios.html">Usuarios</a></li>
    `;
  } else {
    navLinks = `
      <li class="nav-item"><a class="nav-link ${activePage === "inicio" ? "active fw-semibold text-primary" : ""}" href="/index.html">Inicio</a></li>
      <li class="nav-item"><a class="nav-link ${activePage === "constructor" ? "active fw-semibold text-primary" : ""}" href="/constructor.html">Constructor</a></li>
      <li class="nav-item"><a class="nav-link ${activePage === "horarios" ? "active fw-semibold text-primary" : ""}" href="/mis_horarios.html">Mis Horarios</a></li>
      <li class="nav-item"><a class="nav-link ${activePage === "historial" ? "active fw-semibold text-primary" : ""}" href="/historial.html">Historial Académico</a></li>
    `;
  }

  let rightSide = "";
  if (user) {
    const iniciales = `${(user.nombre || "U")[0]}${(user.apellidos || "")[0] || ""}`.toUpperCase();
    const rolLabel = isAdmin ? "Administrador" : "Estudiante";
    rightSide = `
      <div class="d-flex align-items-center gap-2">
        <a href="/perfil.html" class="text-decoration-none d-flex align-items-center gap-2 text-dark">
          <span class="badge rounded-circle bg-primary bg-opacity-10 text-primary p-2 fw-bold">${iniciales}</span>
          <span class="small fw-medium d-none d-md-inline">${user.nombre} ${user.apellidos || ""} - ${rolLabel}</span>
        </a>
        <button class="btn btn-outline-secondary btn-sm" id="btn-logout">Cerrar Sesión</button>
      </div>
    `;
  } else {
    rightSide = `
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-outline-secondary btn-sm px-3" data-bs-toggle="modal" data-bs-target="#modalLogin">Iniciar Sesión</button>
        <button class="btn btn-us-primary btn-sm px-3" data-bs-toggle="modal" data-bs-target="#modalRegistro">Crear Cuenta</button>
      </div>
    `;
  }

  container.innerHTML = `
    <nav class="navbar navbar-expand-lg us-navbar">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="/index.html">
          <span class="us-brand-icon"><i class="bi bi-calendar3"></i></span>
          <span>UniSchedule</span>
          <span class="us-badge-periodo ms-1">${isAdmin ? "Rol: Administrador" : "Periodo: Otoño 2026"}</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#usNavbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="usNavbarNav">
          <ul class="navbar-nav mx-auto gap-lg-3">${navLinks}</ul>
          ${rightSide}
        </div>
      </div>
    </nav>
  `;

  const logoutBtn = document.getElementById("btn-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      clearSession();
      window.location.href = "/index.html";
    });
  }
}
