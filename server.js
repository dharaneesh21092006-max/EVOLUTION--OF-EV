// ─── EV EVOLUTION — Node.js / Express Backend ─────────────────────────────
// Run: npm install express cors && node server.js
// Serves on http://localhost:3000

const express = require('express');
const cors    = require('cors');
const path    = require('path');
const app     = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ── In-memory store ───────────────────────────────────────────────────────
const bookings     = [];
const subscribers  = [];

// ── Models data ───────────────────────────────────────────────────────────
const models = [
  {
    id: 'glacier',
    name: 'EV Glacier',
    subtitle: 'Sport Estate',
    price: 74900,
    range: 520,
    zeroToSixty: 3.1,
    topSpeed: 205,
    charge: 18,
    image: 'image1.png',
    tag: 'NEW',
  },
  {
    id: 'phantom',
    name: 'EV Phantom',
    subtitle: 'Executive Sedan',
    price: 58900,
    range: 480,
    zeroToSixty: 3.8,
    topSpeed: 190,
    charge: 22,
    image: 'image2.png',
    tag: 'BESTSELLER',
  },
  {
    id: 'summit',
    name: 'EV Summit',
    subtitle: 'Premium SUV',
    price: 69900,
    range: 450,
    zeroToSixty: 4.2,
    topSpeed: 175,
    charge: 25,
    image: 'image3.png',
    tag: 'POPULAR',
  },
];

// ── API Routes ────────────────────────────────────────────────────────────
app.get('/api/models',        (_req, res) => res.json(models));
app.get('/api/models/:id',    (req, res) => {
  const m = models.find(m => m.id === req.params.id);
  return m ? res.json(m) : res.status(404).json({ error: 'Not found' });
});

app.post('/api/order', (req, res) => {
  const { name, email, phone, model, color, date } = req.body;
  if (!name || !email || !model)
    return res.status(400).json({ error: 'Name, email and model are required.' });
  const order = { id: `EVE-${Date.now()}`, name, email, phone, model, color, date, createdAt: new Date() };
  bookings.push(order);
  res.status(201).json({ success: true, orderId: order.id, message: `Order ${order.id} confirmed!` });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) return res.status(400).json({ error: 'Invalid email.' });
  if (subscribers.includes(email)) return res.status(409).json({ error: 'Already subscribed.' });
  subscribers.push(email);
  res.status(201).json({ success: true, message: 'Welcome to EV Evolution!' });
});

app.get('/api/stats', (_req, res) => res.json({
  orders: bookings.length,
  subscribers: subscribers.length,
  carsOnRoad: 62400,
  chargingStations: 18500,
  countries: 40,
  avgRange: 490,
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`⚡ EV Evolution server → http://localhost:${PORT}`));
