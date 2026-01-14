const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.text());

const sessions = {}; // { userid: username }
const messages = []; // [{ id, text, username, timestamp }]

function generateUserId() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function requireAuth(req, res, next) {
  const userid = req.headers.userid;

  if (!userid || !sessions[userid]) {
    return res.status(401).json({ error: 'Authentification requise' });
  }

  req.username = sessions[userid];
  next();
}

// GET / - Page d'accueil
app.get('/', requireAuth, (req, res) => {
  res.json({ message: `Bienvenue ${req.username}!` });
});

// POST /signup - Inscription
app.post('/signup', (req, res) => {
  const username = req.query.username;

  if (!username) {
    return res.status(400).json({ error: 'Le parametre username est requis' });
  }

  const userid = generateUserId();
  sessions[userid] = username;

  res.json({ userid });
});

app.get('/messages', requireAuth, (req, res) => {
  res.json(messages);
});

app.post('/messages', requireAuth, (req, res) => {
  // Support both JSON { "text": "..." } and plain text body
  let text;
  if (typeof req.body === 'string') {
    // Plain text body
    text = req.body;
  } else if (req.body && req.body.text) {
    // JSON body with text field
    text = req.body.text;
  }

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Le champ text est requis dans le body' });
  }

  const message = {
    id: messages.length,
    text,
    username: req.username,
    timestamp: new Date().toISOString()
  };

  messages.push(message);

  res.json({ success: true, message });
});

app.get('/messages/:id', requireAuth, (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id) || id < 0 || id >= messages.length) {
    return res.status(404).json({ error: 'Message non trouve' });
  }

  res.json(messages[id]);
});

app.listen(PORT, () => {
  console.log(`API UBO Chat demarre sur le port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});
