const express = require('express');
const cors = require('cors');
const multer = require('multer');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 8080;

// Configurar CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'OPTIONS'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept']
}));

// Middleware para parsear JSON
app.use(bodyParser.json());

// Datos de ejemplo
let tickets = [
  {
    id: 1,
    title: 'Soporte aplicación web',
    author: 'Laura González',
    message: 'No puedo iniciar sesión en la plataforma',
    status: 'Working',
    description: 'Error de login frecuente',
    customer: 'Laura González',
    dateCreated: new Date().toISOString(),
    priority: 'Media',
    representativeId: 1,
    attachment: [] // Nuevo campo obligatorio por la UI
  }
];
let replies = {
  1: [
    { id: 1, message: 'Estamos verificando el error', note: 'Estamos verificando el error', ticketId: 1, author: 'Carlos López', timestamp: new Date().toISOString() }
  ]
};
let representatives = {
  1: { id: 1, name: 'Carlos López', role: 'Soporte', bio: 'Especialista en login', ratingValue: 4 }
};

// GET /tickets
app.get('/tickets', (req, res) => {
  res.json({ tickets: tickets });
});

// GET /tickets/:id
app.get('/tickets/:id', (req, res) => {
  const ticket = tickets.find(t => t.id === parseInt(req.params.id));
  if(ticket) res.json(ticket);
  else res.status(404).json({ error: 'No encontrado' });
});

// POST /tickets
app.post('/tickets', (req, res) => {
  let nuevo = req.body;
  nuevo.id = tickets.length + 1;
  nuevo.dateCreated = new Date().toISOString();
  if(!nuevo.priority) nuevo.priority = 'Media';
  if(!nuevo.representativeId) nuevo.representativeId = 1;
  if(!nuevo.author) nuevo.author = 'Usuario Anónimo';
  if(!nuevo.message) nuevo.message = 'Nuevo ticket creado';
  if(!nuevo.attachment) nuevo.attachment = [];
  tickets.push(nuevo);
  res.json(nuevo);
});

// PUT /tickets/:id
app.put('/tickets/:id', (req, res) => {
  const idx = tickets.findIndex(t => t.id === parseInt(req.params.id));
  if(idx !== -1) {
    tickets[idx] = {...tickets[idx], ...req.body};
    res.json(tickets[idx]);
  } else {
    res.status(404).json({error: 'No encontrado'});
  }
});

// GET /tickets/replies/:id
app.get('/tickets/replies/:id', (req, res) => {
  const rid = req.params.id;
  res.json({ notes: replies[rid] || [] });
});

// POST /tickets/replies/:id
app.post('/tickets/replies/:id', (req, res) => {
  const rid = req.params.id;
  if(!replies[rid]) replies[rid] = [];
  let nueva = { id: replies[rid].length + 1, ...req.body };
  if(!nueva.author) nueva.author = 'Carlos López';
  if(!nueva.note) nueva.note = nueva.message ? nueva.message : 'Nueva respuesta';
  if(!nueva.timestamp) nueva.timestamp = new Date().toISOString();
  replies[rid].push(nueva);
  res.json(nueva);
});

// GET /representative-information/:id
app.get('/representative-information/:id', (req, res) => {
  const rep = representatives[req.params.id];
  if(rep) res.json(rep);
  else res.status(404).json({error: 'Representative not found'});
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor API ejecutándose en http://localhost:${PORT}`);
  console.log(`Endpoints disponibles:`);
  console.log(`  GET    /tickets`);
  console.log(`  GET    /tickets/:id`);
  console.log(`  POST   /tickets`);
  console.log(`  PUT    /tickets/:id`);
  console.log(`  GET    /tickets/replies/:id`);
  console.log(`  POST   /tickets/replies/:id`);
  console.log(`  GET    /representative-information/:id`);
});
