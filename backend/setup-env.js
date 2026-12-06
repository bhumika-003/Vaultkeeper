// Creates .env with fresh random secrets (only if .env does not exist)
const fs = require('fs');
const crypto = require('crypto');
if (fs.existsSync('.env')) { console.log('.env already exists, leaving it alone'); process.exit(0); }
const r = () => crypto.randomBytes(32).toString('hex');
fs.writeFileSync('.env',
`PORT=5001
MONGODB_URI=mongodb://localhost:27017/passwordManagerDB
JWT_SECRET=${r()}
ENCRYPTION_KEY=${r()}
CLIENT_URL=http://localhost:5173
`);
console.log('.env created');
