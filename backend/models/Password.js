const m = require('mongoose');
module.exports = m.model('Password', new m.Schema({
  source: { type: String, required: true, unique: true, trim: true },
  username: { type: String, required: true, trim: true },
  encryptedPassword: { type: String, required: true },
  iv: { type: String, required: true }
}, { timestamps: true }), 'passwords');
