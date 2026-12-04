"use strict";

require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Asignatura = require("./models/Asignatura");
const Oferta = require("./models/Oferta");
const Prerrequisito = require("./models/Prerrequisito");
const Historial = require("./models/Historial");
const Horario = require("./models/Horario");

async function seed() {
  await connectDB();

  console.log("Limpiando colecciones existentes...");
  await Promise.all([
    User.deleteMany({}),
    Asignatura.deleteMany({}),
    Oferta.deleteMany({}),
    Prerrequisito.deleteMany({}),
    Historial.deleteMany({}),
    Horario.deleteMany({})
  ]);

  // 1. Usuarios demo (1 admin + 1 estudiante)
  const admin = await User.create({
    nombre: "Admin",
    apellidos: "ITESO",
    correo: "admin@iteso.mx",
    password: "Password123",
    tipoUsuario: "administrador"
  });

  const estudiante = await User.create({
    nombre: "Josué",
    apellidos: "Delgado",
    correo: "josue@iteso.mx",
    password: "Password123",
    tipoUsuario: "estudiante"
  });

  // 2. Asignaturas base (tomadas de los mockups de VentanasVisuales)
  const asignaturasData = [
    { clave: "IS101", nombre: "Programación I", creditos: 8, departamento: "Ingeniería de Sistemas", descripcion: "Fundamentos de programación estructurada y lógica computacional." },
    { clave: "IS205", nombre: "Programación II", creditos: 8, departamento: "Ingeniería de Sistemas", descripcion: "Programación orientada a objetos y patrones básicos." },
    { clave: "IS210", nombre: "Estructuras de Datos", creditos: 8, departamento: "Ingeniería de Sistemas", descripcion: "Listas, árboles, grafos y análisis de algoritmos." },
    { clave: "IS310", nombre: "Ingeniería de Software", creditos: 6, departamento: "Ingeniería de Sistemas", descripcion: "Ciclo de vida, metodologías ágiles y arquitectura de software." },
    { clave: "IS345", nombre: "Bases de Datos", creditos: 8, departamento: "Ingeniería de Sistemas", descripcion: "Modelado relacional, SQL y bases de datos NoSQL." },
    { clave: "IS450", nombre: "Sistemas Distribuidos", creditos: 8, departamento: "Ingeniería de Sistemas", descripcion: "Arquitecturas distribuidas, concurrencia y microservicios." },
    { clave: "MA110", nombre: "Matemáticas I", creditos: 6, departamento: "Matemáticas", descripcion: "Cálculo diferencial e integral aplicado a ingeniería." },
    { clave: "MA120", nombre: "Matemáticas II", creditos: 6, departamento: "Matemáticas", descripcion: "Álgebra lineal y ecuaciones diferenciales." },
    { clave: "MA220", nombre: "Estadística Aplicada", creditos: 6, departamento: "Matemáticas", descripcion: "Probabilidad, distribuciones e inferencia estadística." },
    { clave: "HU105", nombre: "Comunicación Profesional", creditos: 4, departamento: "Humanidades", descripcion: "Expresión oral y escrita en entornos profesionales." }
  ];

  const asignaturas = await Asignatura.insertMany(asignaturasData);
  const byClave = {};
  asignaturas.forEach((a) => {
    byClave[a.clave] = a._id;
  });

  // 3. Prerrequisitos / Seriación
  await Prerrequisito.insertMany([
    { idAsignatura: byClave["IS205"], idPrerrequisito: byClave["IS101"] },
    { idAsignatura: byClave["IS210"], idPrerrequisito: byClave["IS205"] },
    { idAsignatura: byClave["IS310"], idPrerrequisito: byClave["IS205"] },
    { idAsignatura: byClave["IS345"], idPrerrequisito: byClave["IS210"] },
    { idAsignatura: byClave["IS450"], idPrerrequisito: byClave["IS345"] },
    { idAsignatura: byClave["MA120"], idPrerrequisito: byClave["MA110"] },
    { idAsignatura: byClave["MA220"], idPrerrequisito: byClave["MA120"] }
  ]);

  // 4. Ofertas académicas (12 ofertas para probar filtros, cruces y paginado)
  const ofertas = await Oferta.insertMany([
    {
      idAsignatura: byClave["IS345"],
      profesor: "Juan Pérez",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula B-204",
      cupoDisponible: 12,
      horarios: [
        { dia: "Lunes", horaInicio: "09:00", horaFin: "11:00" },
        { dia: "Miércoles", horaInicio: "09:00", horaFin: "11:00" }
      ]
    },
    {
      idAsignatura: byClave["IS345"],
      profesor: "Juan Pérez",
      periodo: "Otoño 2026",
      seccion: "Sección B",
      aula: "Aula B-201",
      cupoDisponible: 15,
      horarios: [
        { dia: "Lunes", horaInicio: "07:00", horaFin: "09:00" },
        { dia: "Miércoles", horaInicio: "07:00", horaFin: "09:00" }
      ]
    },
    {
      idAsignatura: byClave["IS450"],
      profesor: "Laura Méndez",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula B-305",
      cupoDisponible: 10,
      horarios: [
        { dia: "Martes", horaInicio: "11:00", horaFin: "13:00" },
        { dia: "Jueves", horaInicio: "11:00", horaFin: "13:00" }
      ]
    },
    {
      idAsignatura: byClave["IS310"],
      profesor: "Ana Torres",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula A-102",
      cupoDisponible: 18,
      horarios: [
        { dia: "Lunes", horaInicio: "09:00", horaFin: "11:00" },
        { dia: "Jueves", horaInicio: "09:00", horaFin: "11:00" }
      ]
    },
    {
      idAsignatura: byClave["IS310"],
      profesor: "Ana Torres",
      periodo: "Otoño 2026",
      seccion: "Sección B",
      aula: "Aula A-104",
      cupoDisponible: 14,
      horarios: [
        { dia: "Lunes", horaInicio: "11:00", horaFin: "13:00" },
        { dia: "Jueves", horaInicio: "09:00", horaFin: "11:00" }
      ]
    },
    {
      idAsignatura: byClave["MA220"],
      profesor: "Carlos Ruiz",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula C-301",
      cupoDisponible: 20,
      horarios: [
        { dia: "Martes", horaInicio: "11:00", horaFin: "13:00" },
        { dia: "Viernes", horaInicio: "11:00", horaFin: "13:00" }
      ]
    },
    {
      idAsignatura: byClave["MA220"],
      profesor: "Carlos Ruiz",
      periodo: "Otoño 2026",
      seccion: "Sección B",
      aula: "Aula C-302",
      cupoDisponible: 16,
      horarios: [
        { dia: "Miércoles", horaInicio: "11:00", horaFin: "13:00" },
        { dia: "Jueves", horaInicio: "11:00", horaFin: "13:00" }
      ]
    },
    {
      idAsignatura: byClave["HU105"],
      profesor: "Elena García",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula D-105",
      cupoDisponible: 22,
      horarios: [
        { dia: "Miércoles", horaInicio: "15:00", horaFin: "17:00" }
      ]
    },
    {
      idAsignatura: byClave["HU105"],
      profesor: "Elena García",
      periodo: "Otoño 2026",
      seccion: "Sección B",
      aula: "Aula D-108",
      cupoDisponible: 19,
      horarios: [
        { dia: "Miércoles", horaInicio: "13:00", horaFin: "15:00" }
      ]
    },
    {
      idAsignatura: byClave["IS210"],
      profesor: "Miguel Herrera",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula B-102",
      cupoDisponible: 15,
      horarios: [
        { dia: "Lunes", horaInicio: "11:00", horaFin: "13:00" },
        { dia: "Miércoles", horaInicio: "11:00", horaFin: "13:00" }
      ]
    },
    {
      idAsignatura: byClave["IS205"],
      profesor: "Sofía Ramírez",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula A-205",
      cupoDisponible: 17,
      horarios: [
        { dia: "Martes", horaInicio: "09:00", horaFin: "11:00" },
        { dia: "Jueves", horaInicio: "09:00", horaFin: "11:00" }
      ]
    },
    {
      idAsignatura: byClave["MA120"],
      profesor: "Roberto Díaz",
      periodo: "Otoño 2026",
      seccion: "Sección A",
      aula: "Aula C-101",
      cupoDisponible: 25,
      horarios: [
        { dia: "Lunes", horaInicio: "07:00", horaFin: "09:00" },
        { dia: "Viernes", horaInicio: "07:00", horaFin: "09:00" }
      ]
    }
  ]);

  // 5. Historial académico de Josué (ha aprobado hasta IS210 y MA120, así IS345 está disponible e IS450 bloqueada)
  await Historial.insertMany([
    { idUsuario: estudiante._id, idAsignatura: byClave["IS101"] },
    { idUsuario: estudiante._id, idAsignatura: byClave["IS205"] },
    { idUsuario: estudiante._id, idAsignatura: byClave["IS210"] },
    { idUsuario: estudiante._id, idAsignatura: byClave["MA110"] },
    { idUsuario: estudiante._id, idAsignatura: byClave["MA120"] }
  ]);

  // 6. Dos horarios guardados de ejemplo para probar Mis Horarios y Comparador
  await Horario.insertMany([
    {
      idUsuario: estudiante._id,
      nombre: "Horario Opción 1",
      etiqueta: "Matutino",
      periodo: "Otoño 2026",
      estado: "guardado",
      ofertas: [ofertas[1]._id, ofertas[3]._id, ofertas[5]._id, ofertas[7]._id]
    },
    {
      idUsuario: estudiante._id,
      nombre: "Horario Opción 2",
      etiqueta: "Compacto",
      periodo: "Otoño 2026",
      estado: "guardado",
      ofertas: [ofertas[0]._id, ofertas[4]._id, ofertas[6]._id, ofertas[8]._id]
    }
  ]);

  console.log("Seed completado con éxito:");
  console.log(`- Admin: ${admin.correo} / Password123`);
  console.log(`- Estudiante: ${estudiante.correo} / Password123`);
  console.log(`- Asignaturas: ${asignaturas.length} | Ofertas: ${ofertas.length}`);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Error ejecutando seed:", err);
  process.exit(1);
});
