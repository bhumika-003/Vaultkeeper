const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const Auth = require('../models/Auth');

const limiter = rateLimit({
  windowMs: 60 * 1000, max: 5, skipSuccessfulRequests: true,
  message: { message: 'Too many wrong attempts. Try again after 1 minute.' }
});

router.get('/status', async (req, res) => res.json({ isSet: !!(await Auth.findOne()) }));

router.post('/setup', async (req, res) => {
  const { password } = req.body;
  if (!password || password.length < 8) return res.status(400).json({ message: 'Minimum 8 characters required' });
  if (await Auth.findOne()) return res.status(409).json({ message: 'Master password already set' });
  const saltRounds = 10;
  await Auth.create({ type: 'auth', hash: await bcrypt.hash(password, saltRounds), saltRounds });
  res.status(201).json({ message: 'Master password set' });
});

router.post('/unlock', limiter, async (req, res) => {
  const doc = await Auth.findOne();
  if (!doc || !(await bcrypt.compare(req.body.password || '', doc.hash)))
    return res.status(401).json({ message: 'Incorrect password. Try again.' });
  const token = jwt.sign({ vault: true }, process.env.JWT_SECRET, { expiresIn: '15m' });
  res.json({ token });
});

router.post('/verify', limiter, async (req, res) => {
  const doc = await Auth.findOne();
  const ok = doc && await bcrypt.compare(req.body.password || '', doc.hash);
  ok ? res.json({ valid: true }) : res.status(401).json({ message: 'Incorrect password. Try again.' });
});

module.exports = router;
