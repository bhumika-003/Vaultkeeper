require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.set('trust proxy', 1);
const allowed = (process.env.CLIENT_URL || "").split(",").map(s => s.trim()).map(s => s.endsWith("/") ? s.slice(0, -1) : s).filter(Boolean);
console.log("CORS allowed:", allowed);
app.use(cors({ origin: (origin, cb) => cb(null, !origin || allowed.includes(origin)) }));
app.use(express.json());
app.get("/", (req, res) => res.json({ app: "VaultKeeper API", status: "running" }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/passwords', require('./routes/passwords'));

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5001, () => console.log('Server up')))
  .catch((e) => console.error('DB error', e.message));
