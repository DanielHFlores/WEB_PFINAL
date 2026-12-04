# Contexto Maestro del Proyecto Integrador — UniSchedule

> **Propósito de este documento:** Fuente única de verdad (Single Source of Truth) para el desarrollo colaborativo y asistencia por IA de **UniSchedule**. Consolida la Guía de Aprendizaje, la Rúbrica oficial, el documento de Requerimientos (Back-end, Front-end y REST API), los 7 mockups de `VentanasVisuales` y las convenciones técnicas vistas en clase.  
> **Documento vivo:** Cualquier nuevo requerimiento, cambio de alcance o acuerdo del equipo debe registrarse en la **Sección 11 (Bitácora de Nuevos Requerimientos y Decisiones)**.

---

## 1. Resumen General del Proyecto

- **Nombre de la aplicación:** **UniSchedule** (*Planeación académica · Comunidad universitaria ITESO*)
- **Materia:** Desarrollo de Aplicaciones y Servicios Web (`ESI3124B` — Otoño 2026)
- **Profesor:** Ing. Jorge Barba Ortega
- **Problema que resuelve:** Permitir a los estudiantes universitarios consultar la oferta académica oficial del periodo (ej. *Otoño 2026*), registrar su historial de materias aprobadas y construir, validar, guardar, clonar y comparar múltiples opciones de horario semanal antes de su inscripción definitiva.
- **Diferenciadores clave:**
  1. Validación automática de **prerrequisitos / seriación** contra el historial académico del alumno (bloqueando asignaturas cuyos requisitos no se cumplen).
  2. Trabajo directo sobre la **oferta académica oficial** gestionada por administradores (evitando captura manual errónea).
  3. **Detección automática de cruces de horario** en tiempo real sobre una vista semanal (`07:00–21:00`).
  4. **Comparador de horarios** lado a lado con cálculo automático de métricas (créditos totales, madrugadas a las `07:00`, horas hueco entre clases y días libres) y opción de compartir borradores.

---

## 2. Reglas del Curso, Stack Obligatorio y Rúbrica

### 2.1 Restricción Estricta de Tecnologías (Regla #24 — Guía de Aprendizaje)
> **IMPORTANTE:** En el proyecto integrador se permite apoyo de herramientas de IA **únicamente manteniendo las tecnologías vistas en clase** y asegurando que cada integrante pueda explicar todo su código. **No utilizar** frameworks/librerías ajenas al curso (nada de React, Vue, Angular, Next.js, TypeScript, Firebase, ORMs distintos a Mongoose, etc.).

### 2.2 Stack Oficial y Convenciones de Clase (Verificado en Prácticas y Sesiones)
- **Back-end:**
  - **Runtime y Servidor:** Node.js + Express (`express`, `cors`), CommonJS (`"use strict";`, `require` / `module.exports`).
  - **Base de Datos:** MongoDB Atlas + `mongoose` (mínimo 3 colecciones adicionales sin contar `usuarios`).
  - **Seguridad y Autenticación:** `bcrypt` (`hashSync` / `compareSync`, salt `10`) para contraseñas + `jsonwebtoken` (`jwt.sign` / `jwt.verify`) enviando el token en el header `x-auth` (o `Authorization`) y exponiendo `req.userInfo` en el middleware.
  - **Variables de entorno (`.env` / Render):**
    - `PORT` (default `3000`)
    - `MONGODB_URI` (cadena de conexión a MongoDB Atlas)
    - `TOKEN_KEY` (clave secreta para firmar JWT)
- **Front-end:**
  - **Estructura y Estilos:** HTML5 semántico + CSS3 personalizado (`styles.css`) + **Bootstrap** (grid responsivo, modales, tablas, formularios, badges) + librería de íconos CDN (Font Awesome / Bootstrap Icons).
  - **Lógica Cliente:** Vanilla JavaScript (`"use strict";`), consumo de API mediante `fetch` / `XMLHttpRequest` centralizado en módulos tipo `ajax_handler.js`, almacenamiento de sesión en `localStorage` (`token`, datos básicos del usuario/rol).
- **Despliegue y Repositorio:**
  - Repositorio en **GitHub / GitLab** con **commits claros por cada integrante** (la calificación final es individual según participación).
  - Aplicación integrada y desplegada en **Render** (accesible públicamente en internet, no `localhost`).

### 2.3 Rúbrica Oficial de Evaluación (100 Puntos)
| Criterio | Puntaje | Requisitos clave a cubrir |
| :--- | :---: | :--- |
| **Login / Register (JWT)** | **20 pts** | Registro con validaciones, hash `bcrypt`, login devolviendo JWT, protección de rutas por token y rol (`estudiante` / `administrador`), cierre de sesión. |
| **CRUD Backend** | **30 pts** | REST API con **al menos 5 operaciones CRUD completas**, validaciones previas a guardar en BD, lógica de cruces y seriación. |
| **CRUD Frontend** | **20 pts** | Interfaces conectadas a la REST API, listados con **íconos de editar/borrar**, acceso al detalle, **búsqueda/filtros**, **paginado**, **uso de imágenes** y validaciones en formularios. |
| **MongoDB / Mongoose** | **10 pts** | Esquemas Mongoose bien tipados y validados, **mínimo 3 colecciones sin contar usuarios**, datos precargados (seed) de catálogo/oferta/seriación. |
| **Manejo de errores** | **10 pts** | Códigos HTTP correctos (`400`, `401`, `403`, `404`, `409`, `500`), mensajes claros en UI y **páginas de error** (`404` / acceso denegado). |
| **Despliegue en Render** | **5 pts** | Back-end + Front-end integrados funcionando en URL pública de Render con MongoDB Atlas. |
| **Interfaz responsiva** | **5 pts** | Adaptación correcta a escritorio, tablet y móvil mediante Bootstrap + CSS media queries. |
| **TOTAL** | **100 pts** | *(Mínimo aprobatorio del proyecto para acreditar la materia: 60/100)* |

---

## 3. Equipo y Distribución de Responsabilidades (Nivelada — Módulos Verticales)

> **Decisión de coordinación (2026-12-03):** Se niveló la distribución inicial de `Requerimientos.pdf` aplicando el esquema de **módulos verticales** (cada integrante es dueño de punta a punta de su entidad: Back-end + Front-end Estudiante + pestaña Admin correspondiente) para eliminar cuellos de botella, evitar conflictos en Git y facilitar que cada integrante explique su código completo ante el profesor.

| Integrante | Rama Git | Módulo (Dueño completo) | Back-end asignado | Front-end asignado | Archivos exclusivos (cero conflictos) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Nathalie** | `feat/nathalie-usuarios` | **Usuarios, Seguridad (JWT) y Admin Usuarios** | Registro + `bcrypt`, Login/Logout + middleware `JWT` (`x-auth`), CRUD `Usuarios` y cambio de rol. | Ventana principal + modales **Login** y **Registro**, **Perfil del estudiante** (con avatar/imagen), **Admin → Usuarios** (paginado) y página **`404.html`**. | `routes/auth_users.js`, `controllers/users_controller.js`, `public/index.html`, `public/perfil.html`, `public/admin_usuarios.html`, `public/404.html`, `public/js/auth.js`, `public/js/admin_usuarios.js` |
| **Daniel** | `feat/daniel-catalogo` | **Catálogo de Asignaturas y Oferta Académica** | CRUD `Asignaturas` y CRUD `Ofertas` (con bloques día/hora, filtros por periodo/depto/profesor y paginación). | **Admin → Oferta Académica** + Modal crear/editar oferta (paginado y filtros), **Admin → Asignaturas** y vista/modal **Explorar materias y Detalle**. | `routes/catalogo.js`, `controllers/catalogo_controller.js`, `public/explorar.html`, `public/admin_ofertas.html`, `public/admin_asignaturas.html`, `public/js/catalogo.js`, `public/js/admin_ofertas.js`, `public/js/admin_asignaturas.js` |
| **Josué** | `feat/josue-constructor` | **Seriación, Historial y Constructor de Horario** | CRUD `Prerrequisitos` (validación anti auto-referencia), CRUD `Historial Académico` y validación de seriación vs historial. | **Historial Académico**, **Admin → Prerrequisitos** y **Constructor de Horario** (catálogo lateral, bloqueo por seriación y calendario semanal `07:00–21:00`). | `routes/seriacion.js`, `controllers/seriacion_controller.js`, `public/historial.html`, `public/constructor.html`, `public/admin_prerrequisitos.html`, `public/js/historial.js`, `public/js/constructor.js`, `public/js/admin_prerrequisitos.js` |
| **Jesús** | `feat/jesus-horarios` | **Horarios, Cruces, Comparador y Base/Render** | Base común (`server.js`, modelos Mongoose, `seed.js`), CRUD `Horarios` (guardar, editar, clonar, borrar), **detección de cruces** y **métricas**. | **Mis Horarios** (horarios guardados), **Comparador de Horarios** (doble vista semanal + tabla comparativa + imprimir PDF), integración final y **Render**. | `routes/horarios.js`, `controllers/horarios_controller.js`, `public/mis_horarios.html`, `public/comparador.html`, `public/js/mis_horarios.js`, `public/js/comparador.js` |

*(Ver también la guía resumida para el equipo en `.ide/REPARTO_EQUIPO.md`.)*

---

## 4. Roles de Usuario y Permisos

### 4.1 Estudiante (`estudiante`)
1. **Cuenta y Perfil:** Registrarse, iniciar/cerrar sesión, consultar y modificar datos de su perfil (nombre, apellidos, foto/avatar, contraseña).
2. **Catálogo y Oferta:** Consultar asignaturas y ofertas del periodo activo, ver detalles, buscar por clave/nombre y filtrar por día, horario, créditos, departamento o profesor.
3. **Historial Académico:** Consultar, registrar y eliminar asignaturas aprobadas previamente.
4. **Seriación:** Consultar prerrequisitos de cada asignatura y visualizar automáticamente si los cumple o si la materia está bloqueada.
5. **Constructor y Horarios Guardados:** Crear horarios, agregar/quitar ofertas, recibir alertas en tiempo real de cruces o falta de prerrequisitos, guardar borradores/versiones, clonar horarios, editarlos y eliminarlos.
6. **Comparador:** Seleccionar 2 versiones guardadas para compararlas visualmente y mediante tabla de métricas.

### 4.2 Administrador (`administrador`)
1. **Sesión:** Iniciar y cerrar sesión con redirección automática al panel administrativo.
2. **Gestión de Usuarios:** Consultar listado de usuarios, ver detalle, cambiar rol (`estudiante` ↔ `administrador`) y eliminar usuarios.
3. **Gestión de Asignaturas:** Registrar, consultar, modificar y eliminar asignaturas del catálogo.
4. **Gestión de Ofertas y Horarios de Oferta:** Registrar, consultar (con filtros y paginación), modificar y eliminar ofertas por periodo, profesor y bloques de día/hora.
5. **Gestión de Prerrequisitos / Seriación:** Registrar, consultar, modificar y eliminar relaciones de seriación entre asignaturas (validando que una asignatura no sea prerrequisito de sí misma ni forme ciclos inválidos).

---

## 5. Modelo de Datos (MongoDB / Mongoose)

> **Nota de diseño:** En `Requerimientos.pdf` se ejemplificaron llaves enteras (`idUsuario`, `idAsignatura`, etc.). En **MongoDB / Mongoose** se usarán `_id` (`ObjectId`) nativos (o un campo incremental auxiliar si se desea legibilidad en URLs), unificando campos requeridos por el documento y por los mockups de `VentanasVisuales`. Esto supera ampliamente el mínimo de 3 colecciones adicionales a `users`.

### 5.1 Colección `users` (Usuario)
- `nombre` (`String`, requerido, ej. `"Josué"`)
- `apellidos` (`String`, requerido en mockup Registro, ej. `"Delgado"`)
- `correo` (`String`, requerido, único, formato institucional `@iteso.mx`, ej. `"josue@iteso.mx"`)
- `password` (`String`, requerido, mínimo 8 caracteres antes de hashear con `bcrypt`)
- `tipoUsuario` (`String`, `enum: ['estudiante', 'administrador']`, default `'estudiante'`)
- `imagen` (`String`, URL/ruta de avatar o foto de perfil — apoya requisito de imágenes en UI)
- `createdAt` (`Date`, default `Date.now`)

### 5.2 Colección `asignaturas` (Asignatura)
- `clave` (`String`, requerido, único, mayúsculas, ej. `"IS345"`)
- `nombre` (`String`, requerido, ej. `"Bases de Datos"`)
- `creditos` (`Number`, entero positivo, requerido, ej. `8`)
- `departamento` (`String`, requerido para filtro Admin, ej. `"Ingeniería de Sistemas"`, `"Matemáticas"`, `"Humanidades"`)
- `descripcion` (`String`, opcional para vista de detalle)

### 5.3 Colección `ofertas` (Oferta de Asignatura + Horario de Oferta embebido)
> Embebe los bloques `horarios` de esa sección/oferta para consultas atómicas rápidas, manteniendo la semántica de *Oferta de asignatura* + *Horario de oferta*.
- `idAsignatura` (`ObjectId` → ref `'Asignatura'`, requerido)
- `profesor` (`String`, requerido, ej. `"Juan Pérez"`)
- `periodo` (`String`, requerido, ej. `"Otoño 2026"`)
- `seccion` (`String`, default `"Sección A"`, visto en Constructor)
- `aula` (`String`, default `"Aula B-204"`, visto en Constructor)
- `cupoDisponible` (`Number`, default `20`, visto en Constructor como `"12 lugares"`)
- `color` (`String`, opcional, color identificador en calendario)
- `horarios` (`Array` no vacío de subdocumentos — *Horario de oferta*):
  - `dia` (`String`, `enum: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']`, requerido)
  - `horaInicio` (`String` formato `"HH:MM"`, ej. `"09:00"`, requerido)
  - `horaFin` (`String` formato `"HH:MM"`, ej. `"11:00"`, requerido; validar `horaFin > horaInicio`)

### 5.4 Colección `prerrequisitos` (Prerrequisito o Seriación)
- `idAsignatura` (`ObjectId` → ref `'Asignatura'`, requerido — materia que exige el requisito, ej. `IS450`)
- `idPrerrequisito` (`ObjectId` → ref `'Asignatura'`, requerido — materia previa que debe estar aprobada, ej. `IS345`)
- **Restricciones:** Índice compuesto único `{ idAsignatura, idPrerrequisito }` y validación `idAsignatura !== idPrerrequisito` (*"Una asignatura no puede ser su propio prerrequisito"*).

### 5.5 Colección `historiales` (Historial Académico)
- `idUsuario` (`ObjectId` → ref `'User'`, requerido)
- `idAsignatura` (`ObjectId` → ref `'Asignatura'`, requerido)
- `fechaRegistro` (`Date`, default `Date.now`)
- **Restricción:** Índice compuesto único `{ idUsuario, idAsignatura }` para no duplicar materias aprobadas.

### 5.6 Colección `horarios` (Horario del Estudiante + Materias dentro del horario)
- `idUsuario` (`ObjectId` → ref `'User'`, requerido)
- `nombre` (`String`, requerido, ej. `"Horario Opción 1"`)
- `etiqueta` (`String`, opcional, ej. `"Matutino"`, `"Compacto"`, visto en Comparador)
- `periodo` (`String`, default `"Otoño 2026"`)
- `estado` (`String`, `enum: ['borrador', 'guardado']`, default `'borrador'`)
- `ofertas` (`Array` de `ObjectId` → ref `'Oferta'` — representa *Materia dentro del horario*)
- `fechaCreacion` (`Date`, default `Date.now`)
- `fechaActualizacion` (`Date`, default `Date.now`)

### 5.7 Datos Precargados (Seed Inicial Obligatorio)
Al inicializar la BD se deberán precargar (basado en `Requerimientos.pdf` y los ejemplos reales de `VentanasVisuales`):
- **Usuarios demo:** 1 Administrador (`admin@iteso.mx`) y 1 Estudiante (`josue@iteso.mx` — Josué Delgado).
- **Asignaturas base:** `IS101` Programación I (8 cr), `IS205` Programación II (8 cr), `IS210` Estructuras de Datos (8 cr), `IS310` Ingeniería de Software (6 cr), `IS345` Bases de Datos (8 cr), `IS450` Sistemas Distribuidos (8 cr), `MA110` Matemáticas I (6 cr), `MA120` Matemáticas II (6 cr), `MA220` Estadística Aplicada (6 cr), `HU105` Comunicación Profesional (4 cr), más ofertas adicionales para demostrar el **paginado** (ej. 16–24 ofertas).
- **Seriación base:** `IS205 ← IS101`, `IS210 ← IS205`, `IS310 ← IS205`, `IS345 ← IS210`, `IS450 ← IS345`, `MA120 ← MA110`, `MA220 ← MA120`, `HU105` (sin prerrequisito).

---

## 6. Especificación de la REST API

Basada en `Requerimientos.pdf` (págs. 11–12), enriquecida con parámetros de consulta para filtros/paginación y operaciones del Constructor/Comparador:

### I. Gestión de Usuarios y Autenticación
| Método | Endpoint | Rol | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/login` | Público | Autentica `correo` y `password`; devuelve `{ token, user }`. |
| `POST` | `/api/logout` | Autenticado | Cierra sesión (confirmación de servidor + limpieza de `localStorage`). |
| `GET` | `/api/usuarios` | Admin | Lista usuarios registrados (soporta `?page=&limit=&search=`). |
| `POST` | `/api/usuarios` | Público | Registro de nuevo usuario estudiante (valida correo, longitud password, hash `bcrypt`). |
| `GET` | `/api/usuarios/:idUsuario` | Propio / Admin | Obtiene detalles del perfil de un usuario. |
| `PUT` | `/api/usuarios/:idUsuario` | Propio / Admin | Actualiza perfil (estudiante) o cambia `tipoUsuario` (solo Admin). |
| `DELETE` | `/api/usuarios/:idUsuario` | Admin | Elimina un usuario (y limpia sus horarios/historial asociados). |

### II. Asignaturas
| Método | Endpoint | Rol | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/asignaturas` | Público / Est / Admin | Lista asignaturas (soporta `?search=&departamento=&creditos=&page=&limit=`). |
| `POST` | `/api/asignaturas` | Admin | Registra nueva asignatura. |
| `GET` | `/api/asignaturas/:idAsignatura` | Público / Est / Admin | Obtiene detalle de asignatura incluyendo sus prerrequisitos y ofertas. |
| `PUT` | `/api/asignaturas/:idAsignatura` | Admin | Modifica datos de una asignatura. |
| `DELETE` | `/api/asignaturas/:idAsignatura` | Admin | Elimina una asignatura (validando integridad con ofertas/seriación). |

### III. Oferta de Asignaturas y Horarios de Oferta
| Método | Endpoint | Rol | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/ofertas` | Público / Est / Admin | Lista ofertas pobladas con asignatura y prerrequisitos (`?periodo=&departamento=&profesor=&dia=&horario=&creditos=&search=&page=&limit=`). |
| `GET` | `/api/ofertas/:idOferta` | Público / Est / Admin | Obtiene detalle completo de una oferta específica. |
| `POST` | `/api/ofertas` | Admin | Registra oferta con profesor, periodo, aula, cupo y bloques de días/horas. |
| `PUT` | `/api/ofertas/:idOferta` | Admin | Modifica oferta y/o sus horarios asociados. |
| `DELETE` | `/api/ofertas/:idOferta` | Admin | Elimina oferta académica. |

### IV. Prerrequisitos / Seriación
| Método | Endpoint | Rol | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/prerrequisitos` | Autenticado | *(Auxiliar Admin/Catálogo)* Lista todas las relaciones de seriación registradas. |
| `GET` | `/api/asignaturas/:idAsignatura/prerrequisitos` | Público / Est / Admin | Consulta los prerrequisitos requeridos por una asignatura. |
| `POST` | `/api/asignaturas/:idAsignatura/prerrequisitos` | Admin | Registra nuevo prerrequisito para la asignatura (valida no auto-referencia ni duplicado). |
| `DELETE` | `/api/prerrequisitos/:idAsignatura/:idPrerrequisito` | Admin | Elimina la relación de prerrequisito indicada. |

### V. Horarios Guardados del Estudiante
| Método | Endpoint | Rol | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/horarios` | Estudiante | Lista todos los horarios guardados del estudiante autenticado. |
| `POST` | `/api/horarios` | Estudiante | Crea un nuevo horario (o clona uno existente); ejecuta validación de prerrequisitos y cruces. |
| `GET` | `/api/horarios/:idHorario` | Estudiante | Obtiene detalle completo del horario con ofertas pobladas y métricas calculadas. |
| `PUT` | `/api/horarios/:idHorario` | Estudiante | Modifica nombre, etiqueta o lista de ofertas del horario (agregar/quitar materias). |
| `DELETE` | `/api/horarios/:idHorario` | Estudiante | Elimina un horario del estudiante. |

### VI. Historial Académico del Estudiante
| Método | Endpoint | Rol | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/usuarios/:idUsuario/historial` | Propio / Admin | Consulta las asignaturas aprobadas por el estudiante. |
| `POST` | `/api/usuarios/:idUsuario/historial` | Propio | Registra una asignatura(s) como aprobada en el historial. |
| `DELETE` | `/api/usuarios/:idUsuario/historial/:idAsignatura` | Propio | Elimina una asignatura del historial académico. |

---

## 7. Reglas de Negocio y Algoritmos Clave

1. **Detección de Cruces de Horario:**
   - Dos ofertas $A$ y $B$ tienen cruce si coinciden en al menos un mismo `dia` y sus intervalos `[horaInicio, horaFin)` se traslapan:
     $$\text{inicio}_A < \text{fin}_B \quad \land \quad \text{inicio}_B < \text{fin}_A$$
     *(Comparando minutos desde medianoche, ej. `"09:00"` = `540`, de modo que `09:00–11:00` y `11:00–13:00` son contiguos y **no** generan cruce).*
   - Tampoco se permite inscribir dos ofertas distintas de la **misma `idAsignatura`** en el mismo horario.
   - **Comportamiento UI vs Guardado:** En el Constructor puede visualizarse la alerta roja de conflicto si el alumno prueba combinaciones o al validar en servidor; para guardar versión final sin cruces (o según modo borrador vs definitivo) se valida y reporta claramente el par de materias y bloque exacto en conflicto (ej. *"Lunes, 09:00–11:00 · IS345 y IS310"*).
2. **Validación de Prerrequisitos (Seriación):**
   - Para una asignatura $X$, se obtienen todos sus `idPrerrequisito` en la colección `prerrequisitos`.
   - Se compara contra el conjunto de `idAsignatura` presentes en `historiales` del estudiante.
   - Si falta al menos un prerrequisito: en el Catálogo la tarjeta aparece bloqueada (`Bloqueado: Requiere IS345`, botón `No disponible`) y el Back-end rechaza agregarla con HTTP `400`/`409` indicando qué clave falta aprobar.
3. **Límite de Créditos:**
   - Tope visual y de negocio: **40 créditos máximos** por horario (`Total Créditos: 24 / 40`).
4. **Cálculo de Métricas para el Comparador de Horarios:**
   - **Total de créditos:** Suma de `creditos` de las ofertas en el horario.
   - **Horas de clase / semana:** Suma de la duración en horas de todos los bloques semanales.
   - **Madrugadas:** Cantidad de días (Lun–Vie) cuya primera clase inicia a las `07:00` (listando cuáles días, ej. *"2 días · lun. y mié."*).
   - **Huecos en el horario:** Para cada día con 2 o más bloques, suma del tiempo libre entre el fin de una clase y el inicio de la siguiente ese mismo día (sin contar antes de la primera ni después de la última clase).
   - **Días libres:** Cantidad de días entre Lunes y Viernes con `0` bloques de clase (ej. *"2 días · mar. y vie."*).

---

## 8. Mapa Completo de Interfaces y Diseño Visual

### 8.1 Pantallas con Mockup Oficial en `.ide/VentanasVisuales/`
1. **`UniSchedule · Ventana principal.pdf`:** Navbar público (`Inicio`, `Constructor`, `Mis Horarios`, `Historial Académico`, `Iniciar Sesión`, `Crear Cuenta`), Hero *"Construye tu próximo semestre"* con CTAs `Comenzar ahora` y `Explorar materias`, preview semanal derecha y 3 tarjetas informativas inferiores.
2. **`UniSchedule · Inicio de sesión.pdf`:** Modal sobre ventana principal (`Correo institucional`, `Contraseña`, `Cancelar`, `Entrar`, link a registro).
3. **`UniSchedule · Registro de cuenta.pdf`:** Modal de creación de cuenta (`Nombre`, `Apellidos`, `Correo institucional @iteso.mx`, `Contraseña` mín. 8 caracteres, `Confirmar contraseña`, `Rol: Estudiante`). *(Nota: la asignación del rol Administrador se restringe por seguridad al panel Admin / seed).*
4. **`UniSchedule · Constructor de horario.pdf`:** Vista dividida en 2 columnas:
   - Izquierda: **Catálogo de asignaturas** (buscador, filtros por Día / Horario / Créditos, tarjetas con estado verde `Prerrequisitos cumplidos` o rojo `Bloqueado: Requiere ...`) + lista **En tu horario** con botón `✕`.
   - Derecha: Calendario semanal `07:00–21:00` (Lun–Vie), contador/banner rojo de conflicto de cruce, bloques coloreados con clave, nombre, hora, aula y profesor.
   - Barra inferior fija: Progreso `Total Créditos: X / 40`, conteo de materias/cruces y botones `Guardar Borrador`, `Clonar Horario`, `Comparar Horarios`.
5. **`UniSchedule · Comparador de Horarios.pdf`:** Selectores `PRIMER HORARIO` vs `SEGUNDO HORARIO`, botones `Crear nuevo horario (+)` y `Compartir con compañeros`, 2 tarjetas semanales lado a lado (con indicador de `Día libre` y botones `Editar en constructor`, `Duplicar / Clonar`, `Exportar PDF`, `Eliminar`) y tabla comparativa inferior **"Tu decisión, con todos los datos"**.
6. **`UniSchedule · Administración de oferta académica.pdf`:** Navbar exclusivo Admin (`Rol: Administrador`, pestañas `Asignaturas`, `Oferta Académica`, `Prerrequisitos / Seriación`, `Usuarios`, `Cerrar Sesión`), barra de búsqueda, botón `+ Registrar Nueva Oferta`, filtros (`Periodo semestral`, `Departamento`, `Profesor`, `Restablecer filtros`) y tabla paginada (`Mostrando 1–8 de 24 ofertas`) con íconos de editar y eliminar.
7. **`Registro de asignaturas.pdf`:** Modal Admin **"Registrar / Editar Oferta de Asignatura"** con selector de asignatura, profesor, periodo, checkboxes de días (`Lunes`–`Viernes`), `Hora de inicio`, `Hora de fin`, `Prerrequisito requerido` y mensajes de error de validación en línea.

### 8.2 Pantallas Adicionales de `Requerimientos.pdf` y Guía (a construir siguiendo el mismo sistema visual)
8. **Mis Horarios (Listado de Horarios Guardados — Estudiante):** Tarjetas de versiones guardadas del alumno con resumen de créditos/materias y accesos rápidos a Constructor, Clonar, Comparar y Eliminar.
9. **Historial Académico (Estudiante):** Buscador/selector de catálogo para marcar materias aprobadas, KPI de créditos aprobados y listado de materias cursadas con botón para quitarlas.
10. **Perfil del Estudiante:** Modal o vista accesible desde el menú superior (`JD · Josué Delgado`) para consultar/editar nombre, apellidos, avatar/imagen y contraseña.
11. **Detalle de Asignatura / Oferta:** Modal informativo con descripción, créditos, departamento, cadena de seriación y secciones ofertadas.
12. **Pestañas restantes del Panel Administrador:**
    - **Asignaturas:** Tabla paginada con CRUD de asignaturas base (`clave`, `nombre`, `creditos`, `departamento`).
    - **Prerrequisitos / Seriación:** Tabla y modal para consultar/agregar/eliminar reglas de seriación.
    - **Usuarios:** Tabla paginada de usuarios registrados con vista de detalle, cambio de rol (`estudiante` / `administrador`) y eliminación.
13. **Página de Error (`404.html` / Estado de Error):** Pantalla amigable con estética UniSchedule para rutas inexistentes o accesos no autorizados.

---

## 9. Sistema de Diseño (Design Tokens de `VentanasVisuales`)

- **Colores Base:**
  - Fondo de aplicación: `#F5F7FB`
  - Tarjetas y Modales: `#FFFFFF`, borde `1px solid #E2E8F0`, `border-radius: 12px` (modales `16px`), sombra suave `0 4px 20px rgba(15, 23, 42, 0.06)`
  - Primario (Botones principales / Links activos): `#2563EB` (`#4F46E5` en acentos Admin y Constructor)
  - Texto primario: `#0F172A` | Texto secundario / etiquetas: `#64748B`
- **Estados Semánticos:**
  - **Éxito** (*Sin cruces* / *Prerrequisitos cumplidos*): Fondo `#DCFCE7`, texto `#15803D`
  - **Peligro / Conflicto / Bloqueo**: Fondo `#FEF2F2`, borde `#FECACA`, texto `#DC2626`
  - **Badge Periodo / Rol Admin**: Fondo `#EEF2FF`, texto `#4338CA`
- **Paleta de Bloques de Materias en Calendario:**
  - Azul suave (`#EFF6FF` / borde `#3B82F6`), Índigo suave (`#EEF2FF` / borde `#6366F1`), Verde azulado (`#ECFDF5` / borde `#10B981`), Morado suave (`#F5F3FF` / borde `#8B5CF6`), Rojo conflicto (`#FEF2F2` / borde `#EF4444`).

---

## 10. Referencias de Archivos Fuente en el Workspace

- Documento de requerimientos y API: `Practicas/Pfinal/.ide/Requerimientos.pdf`
- Guía oficial del curso DASW O2026: `Practicas/Pfinal/.ide/Guia_Aprendizaje_DASW_O2026.pdf`
- Rúbrica de evaluación: `Practicas/Pfinal/.ide/Rubrica.txt`
- Mockups visuales PDF: `Practicas/Pfinal/.ide/VentanasVisuales/`
- Referencia de código servidor/JWT/Mongoose visto en clase: `sesionRender/backend/` y `Practicas/P4/`

---

## 11. Bitácora de Nuevos Requerimientos y Decisiones (Sección Viva)

> *Cada vez que el equipo o el profesor agregue un requerimiento, ajuste un endpoint o tome una decisión de arquitectura, regístralo aquí con fecha para mantener el contexto sincronizado.*

- **[2026-12-03] Inicialización del contexto:** Se consolidaron `Requerimientos.pdf`, `Guia_Aprendizaje_DASW_O2026.pdf`, `Rubrica.txt` y las 7 pantallas de `VentanasVisuales`, verificando compatibilidad estricta con el stack de clase (`Node.js + Express + MongoDB/Mongoose + JWT + bcrypt + HTML/CSS/Bootstrap/Vanilla JS` desplegado en `Render`).
- **[2026-12-03] Nivelación de carga de trabajo (4 módulos verticales):** Se redistribuyeron las vistas de Administrador para que cada integrante implemente Back + Front Estudiante + Front Admin de su propia entidad, trabajando en paralelo desde una Fase 0 común (`server.js` + modelos + `seed.js`). Se creó `.ide/REPARTO_EQUIPO.md` como guía rápida para el equipo.
- **Pendientes por definir con el equipo antes de codificar:**
  - [ ] Confirmar estructura del repositorio Git para el proyecto final (ej. Express sirviendo carpeta `public/` integrada en un solo servicio de Render vs `backend/` y `frontend/` separados).
  - [ ] Confirmar política exacta de cruces al guardar: ¿`Guardar Borrador` permite guardar con cruces advirtiendo al usuario, mientras que marcar horario válido exige `0` cruces, o el backend bloquea siempre cualquier cruce al persistir?
  - [ ] Confirmar alcance del botón *"Compartir con compañeros"* en el Comparador (ej. enlace de solo lectura o código/JSON compartible).
