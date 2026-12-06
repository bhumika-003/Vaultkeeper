const m = require('mongoose');
module.exports = m.model('Auth', new m.Schema({
  type: { type: String, default: 'auth' },
  hash: { type: String, required: true },
  saltRounds: { type: Number, required: true }
}), 'auth');
