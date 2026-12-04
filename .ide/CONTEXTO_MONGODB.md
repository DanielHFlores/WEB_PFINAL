# Contexto Técnico de MongoDB y Mongoose — UniSchedule (Guía para IA y Equipo)

> **Propósito:** Explicar a cualquier integrante o asistente de IA cómo está configurada la base de datos **MongoDB Atlas** en **UniSchedule**, qué esquemas existen en `models/` y qué reglas seguir al desarrollar endpoints CRUD sin romper el trabajo del resto del equipo.

---

## 1. Arquitectura y Conexión Actual

- **Motor y ODM:** MongoDB Atlas (clúster `UniScheduleCluster`, base de datos **`unischedule`**) conectado mediante **`mongoose` v8** (CommonJS).
- **Archivo de conexión:** `config/db.js` (invocado automáticamente al arrancar `server.js` y al ejecutar `seed.js`).
- **Variables de entorno (`.env`):**
  - El archivo `.env` **NO se sube a GitHub** (protegido en `.gitignore`).
  - Plantilla pública en `.env.example`:
    ```env
    PORT=3000
    MONGODB_URI=mongodb+srv://<USUARIO>:<PASSWORD>@unischedulecluster.7cznwsp.mongodb.net/unischedule?retryWrites=true&w=majority&appName=UniScheduleCluster
    TOKEN_KEY=UniSchedule_ClaveSecreta_O2026
    ```
  - *(Pedir el `.env` con las credenciales reales por privado al coordinador del equipo).*
- **Acceso de red en Atlas:** Mantener `0.0.0.0/0` habilitado en **Security → Network Access** para permitir conexiones desde las computadoras de los 4 integrantes y desde **Render**.

---

## 2. Mapa de Colecciones y Esquemas (`models/`)

> **Regla crítica para IA y equipo:** Los 6 modelos ya están definidos en `models/`. **No renombrar campos existentes** sin acordarlo antes con todo el equipo, ya que varios módulos dependen de los mismos atributos.

| Modelo / Archivo | Colección MongoDB | Campos principales | Reglas / Hooks / Índices ya configurados |
| :--- | :--- | :--- | :--- |
| `User` (`models/User.js`) | `users` | `nombre`, `apellidos`, `correo` *(unique)*, `password`, `tipoUsuario` (`estudiante` \| `administrador`), `imagen` | `pre('save')` hashea `password` con `bcrypt` (10 rondas). Método `generateToken(password)` firma JWT. `toJSON()` oculta `password`. |
| `Asignatura` (`models/Asignatura.js`) | `asignaturas` | `clave` *(unique, uppercase)*, `nombre`, `creditos` (`1..20`), `departamento`, `descripcion` | Base del catálogo académico. |
| `Oferta` (`models/Oferta.js`) | `ofertas` | `idAsignatura` *(ref `Asignatura`)*, `profesor`, `periodo`, `seccion`, `aula`, `cupoDisponible`, `horarios: [{ dia, horaInicio, horaFin }]` | Valida formato `"HH:MM"` y exige al menos 1 bloque en `horarios`. |
| `Prerrequisito` (`models/Prerrequisito.js`) | `prerrequisitos` | `idAsignatura` *(ref `Asignatura`)*, `idPrerrequisito` *(ref `Asignatura`)* | Índice único `{ idAsignatura, idPrerrequisito }`. `pre('validate')` impide que una materia sea su propio prerrequisito. |
| `Historial` (`models/Historial.js`) | `historiales` | `idUsuario` *(ref `User`)*, `idAsignatura` *(ref `Asignatura`)*, `fechaRegistro` | Índice único `{ idUsuario, idAsignatura }` para no duplicar materias aprobadas. |
| `Horario` (`models/Horario.js`) | `horarios` | `idUsuario` *(ref `User`)*, `nombre`, `etiqueta`, `periodo`, `estado` (`borrador` \| `guardado`), `ofertas: [ObjectId → Oferta]`, `fechaCreacion` | Almacena cada versión de horario del estudiante y sus ofertas inscritas. |

---

## 3. Pasos para Desarrollar con MongoDB en este Proyecto

### Paso 1 — Configuración inicial en tu máquina (solo la primera vez)
1. Clona el repo y entra a la carpeta del proyecto.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Crea el archivo `.env` en la raíz del proyecto pegando las variables que te compartió el equipo.
4. Arranca el servidor:
   ```bash
   npm start
   ```
   Debes ver en consola:
   - `MongoDB conectado correctamente: unischedule`
   - `UniSchedule escuchando en http://localhost:3000`

### Paso 2 — Advertencia sobre `npm run seed` (BD compartida)
- `seed.js` **borra todas las colecciones** y vuelve a insertar los datos base (`admin@iteso.mx`, `josue@iteso.mx`, 10 asignaturas, 12 ofertas, seriación, historial y 2 horarios de ejemplo).
- **Como los 4 integrantes comparten la misma BD en Atlas:** **NO ejecutes `npm run seed` sin avisar antes al equipo**, o borrarás los datos de prueba que estén usando tus compañeros.

### Paso 3 — Patrones obligatorios al programar endpoints con Mongoose

1. **Usar `async / await` + `try / catch` delegando a `next(err)`:**
   El manejador global en `server.js` ya convierte automáticamente:
   - `ValidationError` → HTTP `400`
   - `CastError` (ObjectId inválido) → HTTP `400`
   - Código `11000` (campo único duplicado) → HTTP `409`

   ```js
   router.post("/asignaturas", verifyToken, verifyAdmin, async (req, res, next) => {
     try {
       const nueva = await Asignatura.create(req.body);
       res.status(201).json(nueva);
     } catch (err) {
       next(err);
     }
   });
   ```

2. **Validar existencia antes de responder (`404`) y usar `{ new: true, runValidators: true }` en `PUT`:**
   ```js
   const actualizada = await Asignatura.findByIdAndUpdate(
     req.params.idAsignatura,
     req.body,
     { new: true, runValidators: true }
   );
   if (!actualizada) {
     return res.status(404).json({ error: "Asignatura no encontrada" });
   }
   res.json(actualizada);
   ```

3. **Cómo usar `populate()` para traer relaciones:**
   - Ofertas con su asignatura:
     ```js
     Oferta.find(filtro).populate("idAsignatura");
     ```
   - Horarios del estudiante con ofertas y asignaturas anidadas:
     ```js
     Horario.find({ idUsuario: req.userInfo._id }).populate({
       path: "ofertas",
       populate: { path: "idAsignatura" }
     });
     ```

4. **Cómo implementar Paginación + Búsqueda (requerido por la Guía del curso):**
   ```js
   const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
   const limit = Math.max(parseInt(req.query.limit, 10) || 8, 1);
   const skip = (page - 1) * limit;

   const [items, total] = await Promise.all([
     Oferta.find(filtro).populate("idAsignatura").skip(skip).limit(limit),
     Oferta.countDocuments(filtro)
   ]);

   res.json({
     items,
     total,
     page,
     totalPages: Math.ceil(total / limit)
   });
   ```

5. **Seguridad al actualizar usuarios (`User`):**
   - Si se actualiza `password`, usar `user.save()` (en lugar de `findByIdAndUpdate`) para que se ejecute el hook `pre('save')` de `bcrypt`.
   - Nunca permitir que un estudiante cambie su propio `tipoUsuario` a `administrador` desde `PUT /api/usuarios/:id`.

---

## 4. Despliegue en Render (Checklist MongoDB)

Al desplegar en **Render** como **Web Service**:
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables en Render:**
  - `MONGODB_URI` = cadena de MongoDB Atlas con `/unischedule`
  - `TOKEN_KEY` = clave secreta JWT
- Verificar que `0.0.0.0/0` siga activo en **Network Access** de MongoDB Atlas.
