require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: (process.env.CLIENT_URL || "").split(",").map(s => s.trim()) }));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/passwords', require('./routes/passwords'));

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

console.log("env keys:", Object.keys(process.env).filter(k => /MONGO|JWT|ENCRYPTION|CLIENT/.test(k)));
mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5001, () => console.log('Server up')))
  .catch((e) => console.error('DB error', e.message));
