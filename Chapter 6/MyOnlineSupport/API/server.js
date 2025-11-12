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

// Almacenamiento de datos en memoria
let tickets = [
  {
    id: 1,
    title: 'Soporte técnico',
    status: 'Working',
    description: 'Problema con la impresora',
    customer: 'Juan Perez',
    dateCreated: new Date().toISOString(),
    priority: 'Alta' // Campo necesario para la UI
  }
];
let replies = {
  1: [
    { id: 1, message: 'Estamos revisando tu caso', ticketId: 1 }
  ]
};
let representatives = {
  1: { id: 1, name: 'Luis García', role: 'Tecnico', bio: 'Soporte senior', ratingValue: 4 }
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
  if(!nuevo.priority) nuevo.priority = 'Media'; // Añadir prioridad por defecto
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
