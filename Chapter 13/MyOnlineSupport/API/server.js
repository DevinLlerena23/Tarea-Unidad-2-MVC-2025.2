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
app.use(bodyParser.urlencoded({ extended: true }));

// Configurar multer para uploads
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB límite
});

// Crear directorio de uploads si no existe
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Datos mock en memoria
let tickets = [
  {
    id: 10006,
    title: "Website Unavailable",
    author: "Charlotte Illidge",
    authorImage: "image.jpg",
    representativeId: "1",
    priority: 1,
    service: "stylearchive",
    dateCreated: "2018-07-12T16:20:47+00:00",
    status: "Working",
    message: "Hi, My website (thestylearchive) is currently down and I cannot access it. I can successfully login to the back end systems but not the actual website.<br /><br />I have tried on multiple devices and internet connections but none seem to work. <br /><br /> Could you please help?<br /><br /> Thanks!",
    attachment: [{
      filePath: "images/websitedown.jpg",
      fileSize: "87KB",
      timestamp: "2018-07-12T16:20:47+00:00"
    }],
    ticketRating: -1
  },
  {
    id: 10005,
    title: "Account Upgrade",
    author: "Charlotte Illidge",
    authorImage: "image.jpg",
    representativeId: "2",
    priority: 3,
    service: "stylearchive",
    dateCreated: "2018-07-09T08:37:17+00:00",
    status: "Closed",
    message: "Hi, <br /><br />I would like to upgrade my account to the next tier, so that I can include custom HTML in my templates, thanks!",
    attachment: [],
    ticketRating: 4
  },
  {
    id: 10004,
    title: "Advertisements",
    author: "Charlotte Illidge",
    authorImage: "image.jpg",
    representativeId: "3",
    priority: 3,
    service: "stylearchive",
    dateCreated: "2018-06-25T14:54:17+00:00",
    status: "Closed",
    message: "Hi, <br /><br />I would like to include AdSense advertisements on my website, but I cannot seem to find a way to do this. <br /><br />Is this possible? <br /><br />Thanks.",
    attachment: [],
    ticketRating: 5
  },
  {
    id: 10003,
    title: "Data Migration",
    author: "Charlotte Illidge",
    authorImage: "image.jpg",
    representativeId: "4",
    priority: 3,
    service: "stylearchive",
    dateCreated: "2018-06-11T11:22:16+00:00",
    status: "Closed",
    message: "Hi, I need to transfer all my data from my old provider to you. <br /><br />I have a copy of the SQL dump. <br /><br />How do I import this? <br /><br />Thanks,<br /> Charlotte.",
    attachment: [],
    ticketRating: 4
  },
  {
    id: 10002,
    title: "Importing Image",
    author: "Charlotte Illidge",
    authorImage: "image.jpg",
    representativeId: "5",
    priority: 3,
    service: "stylearchive",
    dateCreated: "2018-06-11T17:20:24+00:00",
    status: "Awaiting Customer Response",
    message: "Hi,<br /><br /> I have recently moved over to using your services from my old hosting company. I have a lot of images hosted externally on image upload websites that I would like to migrate over to here.<br /><br />Do you have any tools to support with this? If not would you be able to point me in the right direction?<br /><br /> Many thanks!",
    attachment: [],
    ticketRating: -1
  },
  {
    id: 10001,
    title: "Domain Transfer",
    author: "Charlotte Illidge",
    authorImage: "image.jpg",
    representativeId: "6",
    priority: 2,
    service: "stylearchive",
    dateCreated: "2018-06-11T17:22:29+00:00",
    status: "Closed",
    message: "Hi, Could I please get all the DNS information so that I can point my domain name to your servers please? <br /><br />Can you also assign my domain thestylearchive.co.uk to my account here too? <br /><br />Many thanks!",
    attachment: [],
    ticketRating: 5
  }
];

let replies = {
  10001: [
    {
      id: 1,
      author: "Dom Ainsley",
      timestamp: "2018-06-11T17:24:32+00:00",
      note: "Hi there! My name is Dom and I will helping you today!<br /><br />The nameservers that you require are as follows:<br /><br />ns1.practicalhosting.co.uk<br />ns2.practicalhosting.co.uk.<br /><br />I have added the domain (thestylearchive.co.uk) to your account, so as soon as your DNS has transfered and propagated, you will be good to go!<br /><br />Any further questions - please let me know.<br /><br />Dom",
      attachment: []
    },
    {
      id: 2,
      author: "Charlotte Illidge",
      timestamp: "2018-06-11T17:39:46+00:00",
      note: "Hi Dom, thanks for your help. Everything seems to be working now.<br /><br /> Charlotte",
      attachment: []
    }
  ],
  10002: [],
  10003: [],
  10004: [],
  10005: [],
  10006: []
};

const representatives = {
  "1": {
    name: "James Potts",
    role: "Senior Support Assistant",
    bio: "I am here to help you with any support issues and to ensure you have a great experience, don't hesitate to ask me anything!",
    ratingValue: 4.5
  },
  "2": {
    name: "Nick Dobson",
    role: "Account Management",
    bio: "I am apart of the accounts team. Any issues with your account, such as billing, upgrades or cancellations, I am the guy to come to!",
    ratingValue: 4.5
  },
  "3": {
    name: "Oliver Butler",
    role: "Marketing Manager",
    bio: "I head up the marketing department here. With over 5 years experience, I am ready to help with any marketing or advertising questions you may have.",
    ratingValue: 4
  },
  "4": {
    name: "Reece Jacques",
    role: "Data Guy",
    bio: "I spent a long time in university studying Chemistry, where I found a natural talent in data processing. I am responsible for everything data related, and happy to answer any questions!",
    ratingValue: 4.5
  },
  "5": {
    name: "Imogen Gifford",
    role: "Content Management Expert",
    bio: "I am an expert at content management and here to ensure your content experiences are as smooth as they can be.",
    ratingValue: 4.5
  },
  "6": {
    name: "Dom Ainsley",
    role: "Domain Specialist",
    bio: "I work as part of the domain department to help customers with any domain realted struggles.",
    ratingValue: 4
  }
};

// Helper function para bytes a tamaño legible
function bytesToSize(bytes) {
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  if (bytes == 0) return 'n/a';
  const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
  return Math.round(bytes / Math.pow(1024, i), 2) + ' ' + sizes[i];
}

// ==================== TICKETS ENDPOINTS ====================

// OPTIONS para tickets
app.options('/tickets', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.sendStatus(200);
});

// GET /tickets - Obtener todos los tickets
// Oracle JET Collection puede parsear objetos con propiedad 'tickets' usando un método parse
// Por compatibilidad con el mock original, devolvemos el formato { tickets: [...] }
app.get('/tickets', (req, res) => {
  res.json({ tickets: tickets });
});

// GET /tickets/:id - Obtener un ticket específico
app.get('/tickets/:id', (req, res) => {
  const ticketId = parseInt(req.params.id);
  const ticket = tickets.find(t => t.id === ticketId);
  if (ticket) {
    res.json(ticket);
  } else {
    res.status(404).json({ error: 'Ticket not found' });
  }
});

// POST /tickets - Crear un nuevo ticket
app.post('/tickets', (req, res) => {
  const newTicket = req.body;
  
  // Generar nuevo ID si no existe
  if (!newTicket.id) {
    const maxId = Math.max(...tickets.map(t => t.id), 10000);
    newTicket.id = maxId + 1;
  }
  
  // Inicializar replies si no existen
  if (!replies[newTicket.id]) {
    replies[newTicket.id] = [];
  }
  
  tickets.push(newTicket);
  res.json({});
});

// PUT /tickets/:id - Actualizar un ticket
app.put('/tickets/:id', (req, res) => {
  const ticketId = parseInt(req.params.id);
  const ticketIndex = tickets.findIndex(t => t.id === ticketId);
  
  if (ticketIndex !== -1) {
    // Actualizar campos del ticket
    tickets[ticketIndex] = { ...tickets[ticketIndex], ...req.body };
    res.json(tickets[ticketIndex]);
  } else {
    res.status(404).json({ error: 'Ticket not found' });
  }
});

// OPTIONS para tickets específicos
app.options('/tickets/:id', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.sendStatus(200);
});

// ==================== UPLOAD ENDPOINTS ====================

// POST /tickets/upload/:id - Subir archivo para un ticket
app.post('/tickets/upload/:id', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  const fileSize = bytesToSize(req.file.size);
  const attachment = {
    filePath: req.file.filename,
    fileSize: fileSize,
    timestamp: new Date().toISOString()
  };
  
  // Agregar attachment al ticket si existe
  const ticketId = parseInt(req.params.id);
  const ticket = tickets.find(t => t.id === ticketId);
  if (ticket) {
    if (!ticket.attachment) {
      ticket.attachment = [];
    }
    ticket.attachment.push(attachment);
  }
  
  res.json({});
});

// OPTIONS para upload
app.options('/tickets/upload/:id', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.sendStatus(200);
});

// ==================== REPLIES ENDPOINTS ====================

// OPTIONS para replies
app.options('/tickets/replies/:id', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.sendStatus(200);
});

// GET /tickets/replies/:id - Obtener respuestas de un ticket
app.get('/tickets/replies/:id', (req, res) => {
  const ticketId = parseInt(req.params.id);
  const ticketReplies = replies[ticketId] || [];
  res.json({ notes: ticketReplies });
});

// POST /tickets/replies/:id - Crear una respuesta
app.post('/tickets/replies/:id', (req, res) => {
  const ticketId = parseInt(req.params.id);
  
  // Inicializar array de replies si no existe
  if (!replies[ticketId]) {
    replies[ticketId] = [];
  }
  
  const newReply = {
    id: replies[ticketId].length + 1,
    author: req.body.author || "Charlotte Illidge",
    timestamp: req.body.timestamp || new Date().toISOString(),
    note: req.body.note || '',
    attachment: req.body.attachment || []
  };
  
  replies[ticketId].push(newReply);
  res.json({});
});

// ==================== REPRESENTATIVE ENDPOINTS ====================

// GET /representative-information/:id - Obtener información de representante
app.get('/representative-information/:id', (req, res) => {
  const repId = req.params.id;
  const representative = representatives[repId];
  
  if (representative) {
    res.json(representative);
  } else {
    res.status(404).json({ error: 'Representative not found' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor API ejecutándose en http://localhost:${PORT}`);
  console.log(`Endpoints disponibles:`);
  console.log(`  GET    /tickets`);
  console.log(`  GET    /tickets/:id`);
  console.log(`  POST   /tickets`);
  console.log(`  PUT    /tickets/:id`);
  console.log(`  POST   /tickets/upload/:id`);
  console.log(`  GET    /tickets/replies/:id`);
  console.log(`  POST   /tickets/replies/:id`);
  console.log(`  GET    /representative-information/:id`);
});

