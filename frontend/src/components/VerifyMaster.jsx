import { useState } from 'react';
import { api } from '../api';

export default function VerifyMaster() {
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState({ text: '', ok: true });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api('/api/auth/verify', { method: 'POST', body: { password: pw } });
      setMsg({ text: 'Master password verified', ok: true });
    } catch (err) {
      setMsg({ text: err.message, ok: false });
    }
    setPw('');
  };

  return (
    <>
      <h2 className="page-title">Verify Master Password</h2>
      <form className="card form" onSubmit={submit}>
        <div className="card-body">
          <input type="password" placeholder="Master password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" />
          {msg.text && <p className={`msg ${msg.ok ? 'info' : 'error'}`} role="status">{msg.text}</p>}
          <button>Verify</button>
        </div>
      </form>
    </>
  );
}
