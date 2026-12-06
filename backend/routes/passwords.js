const router = require('express').Router();
const Password = require('../models/Password');
const { encrypt, decrypt } = require('../utils/crypto');
const verifyToken = require('../middleware/auth');

router.use(verifyToken);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res) => {
  const q = req.query.source ? { source: new RegExp(esc(req.query.source), 'i') } : {};
  res.json(await Password.find(q).select('-encryptedPassword -iv'));
});

router.post('/', async (req, res) => {
  const { source, username, password } = req.body;
  if (!source || !username || !password) return res.status(400).json({ message: 'All fields required' });
  const data = { username, ...encrypt(password) };
  const existing = await Password.findOne({ source: new RegExp(`^${esc(source)}$`, 'i') });
  if (existing) {
    Object.assign(existing, data);
    await existing.save();
    return res.json({ message: 'Updated' });
  }
  await Password.create({ source, ...data });
  res.status(201).json({ message: 'Saved' });
});

router.get('/:id/reveal', async (req, res) => {
  const p = await Password.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json({ password: decrypt(p.encryptedPassword, p.iv) });
});

router.delete('/:id', async (req, res) => {
  const p = await Password.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
});

module.exports = router;
