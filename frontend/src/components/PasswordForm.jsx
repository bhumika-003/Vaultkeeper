import { useState } from 'react';
import { api } from '../api';

export default function PasswordForm() {
  const [f, setF] = useState({ source: '', username: '', password: '' });
  const [msg, setMsg] = useState({ text: '', ok: true });
  const [loading, setLoading] = useState(false);
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const d = await api('/api/passwords', { method: 'POST', body: f });
      setMsg({ text: d.message, ok: true });
      setF({ source: '', username: '', password: '' });
    } catch (err) {
      setMsg({ text: err.message, ok: false });
    }
    setLoading(false);
  };

  return (
    <>
      <h2 className="page-title">Add / Update Password</h2>
      <form className="card form" onSubmit={submit}>
        <div className="card-body">
          <input name="source" placeholder="Source (e.g. Gmail)" value={f.source} onChange={change} required />
          <input name="username" placeholder="Username / Email" value={f.username} onChange={change} required />
          <input name="password" type="password" placeholder="Password" value={f.password} onChange={change} required autoComplete="new-password" />
          <p className="hint">Saving an existing source updates it.</p>
          {msg.text && <p className={`msg ${msg.ok ? 'info' : 'error'}`} role="status">{msg.text}</p>}
          <button disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        </div>
      </form>
    </>
  );
}
