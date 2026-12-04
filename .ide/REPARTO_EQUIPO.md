# UniSchedule — Plan de Trabajo del Equipo

> **Objetivo:** Acabar rápido, sin bloquearnos entre nosotros y sin conflictos de Git.  
> **Regla de oro:** Cada quien es dueño completo de su módulo (**Back-end + Front-end Estudiante + su pestaña Admin**) y trabaja en su propia rama y archivos.

---

## Reparto Nivelado (4 Integrantes)

| Integrante | Rama Git | Back-end (Node / Express / Mongoose) | Front-end (HTML / Bootstrap / Vanilla JS) |
| :--- | :--- | :--- | :--- |
| **1. Nathalie**<br>*(Usuarios y Auth)* | `feat/nathalie-usuarios` | • Registro + `bcrypt`<br>• Login / Logout + middleware JWT (`x-auth`)<br>• CRUD `/api/usuarios` y cambio de rol | • **Inicio** (`index.html`) + modales **Login** y **Registro**<br>• **Perfil del estudiante** (con imagen/avatar)<br>• **Admin → Usuarios** (tabla + paginado)<br>• Página de error **`404.html`** |
| **2. Daniel**<br>*(Catálogo y Oferta)* | `feat/daniel-catalogo` | • CRUD `/api/asignaturas`<br>• CRUD `/api/ofertas` (con días/horas, filtros y paginado) | • **Admin → Oferta Académica** + Modal crear/editar oferta *(paginado y filtros)*<br>• **Admin → Asignaturas**<br>• Vista/Modal **Explorar materias y Detalle** |
| **3. Josué**<br>*(Seriación y Constructor)* | `feat/josue-constructor` | • CRUD `/api/prerrequisitos` *(sin auto-referencia)*<br>• CRUD `/api/usuarios/:id/historial`<br>• Validación de seriación vs historial | • **Historial Académico** (marcar/quitar aprobadas)<br>• **Admin → Prerrequisitos**<br>• **Constructor de Horario** (catálogo, bloqueo por seriación y vista semanal `07:00–21:00`) |
| **4. Jesús**<br>*(Horarios, Comparador y Base)* | `feat/jesus-horarios` | • Base inicial (`server.js`, modelos, `seed.js`)<br>• CRUD `/api/horarios` (crear, editar, clonar, borrar)<br>• **Detección de cruces** y **métricas** | • **Mis Horarios** (horarios guardados)<br>• **Comparador de Horarios** (lado a lado + tabla comparativa + PDF)<br>• Integración final y **Despliegue en Render** |

---

## Cómo trabajamos en paralelo (3 Pasos Simples)

1. **Paso 0 — Base Común en `main` (Jesús la sube primero):**
   Se deja listo `server.js`, los 6 modelos de Mongoose, un `seed.js` con materias/ofertas/usuarios demo precargados y el CSS base de UniSchedule. **Así nadie tiene que esperar a otro para probar su código.**
2. **Paso 1 — Cada quien en su rama (en paralelo):**
   ```bash
   git clone https://github.com/ema211/WEB_PFINAL.git
   git checkout -b feat/tu-nombre-modulo
   ```
   Trabaja únicamente en tus archivos asignados para evitar conflictos al unir código.
3. **Paso 2 — Integración y Render:**
   Subimos cada rama, hacemos `merge` a `main`, probamos todo integrado y desplegamos en **Render** con MongoDB Atlas.

---

## Reglas Rápidas para Sacar 100

- **Solo stack de clase:** Node.js, Express, MongoDB/Mongoose, JWT (`x-auth`), `bcrypt`, HTML, CSS, Bootstrap y Vanilla JS *(nada de React/Next/Firebase)*.
- **Commits claros con tu cuenta:** El profe evalúa la participación individual en GitHub.
- **Nunca subir** `node_modules/` ni el archivo `.env` *(ya están bloqueados en `.gitignore`)*.
- **Mockups de referencia:** Todas las pantallas visuales están en `.ide/VentanasVisuales/` y los detalles técnicos en `.ide/CONTEXTO_PROYECTO.md`.
