const crypto = require('crypto');
const key = () => Buffer.from(process.env.ENCRYPTION_KEY, 'hex');

exports.encrypt = (text) => {
  const iv = crypto.randomBytes(16);
  const c = crypto.createCipheriv('aes-256-cbc', key(), iv);
  const enc = Buffer.concat([c.update(text, 'utf8'), c.final()]);
  return { encryptedPassword: enc.toString('hex'), iv: iv.toString('hex') };
};

exports.decrypt = (encHex, ivHex) => {
  const d = crypto.createDecipheriv('aes-256-cbc', key(), Buffer.from(ivHex, 'hex'));
  return Buffer.concat([d.update(Buffer.from(encHex, 'hex')), d.final()]).toString('utf8');
};
