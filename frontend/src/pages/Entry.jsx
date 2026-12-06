import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { PixelLock } from '../components/PixelArt';

export default function Entry() {
  const [isSet, setIsSet] = useState(null);
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    api('/api/auth/status').then(d => setIsSet(d.isSet)).catch(e => setMsg(e.message));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    if (!isSet) {
      if (pw.length < 8) return setMsg('Password must be at least 8 characters');
      if (pw !== confirm) return setMsg('Passwords do not match');
    }
    setLoading(true);
    try {
      if (!isSet) await api('/api/auth/setup', { method: 'POST', body: { password: pw } });
      const { token } = await api('/api/auth/unlock', { method: 'POST', body: { password: pw } });
      sessionStorage.setItem('token', token);
      nav('/dashboard');
    } catch (err) {
      setMsg(err.message);
    }
    setLoading(false);
  };

  if (isSet === null) return <p className="center">{msg || 'Loading...'}</p>;

  return (
    <div className="screen">
      <form className={`card${msg ? ' shake' : ''}`} onSubmit={submit}>
        <div className="card-body">
          <div className="hero"><PixelLock size={80} /></div>
          <h1 className="logo">VaultKeeper</h1>
          <h3 className="sub">{isSet ? 'Unlock Vault' : 'Set Master Password'}</h3>
          <input
            type="password"
            placeholder="Master password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            autoComplete={isSet ? 'current-password' : 'new-password'}
          />
          {!isSet && (
            <input
              type="password"
              placeholder="Confirm password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              autoComplete="new-password"
            />
          )}
          {!isSet && <p className="hint">Use at least 8 characters.</p>}
          {msg && <p className="msg error" role="alert">{msg}</p>}
          <button disabled={loading}>
            {loading ? 'Please wait...' : isSet ? 'Unlock' : 'Set Password'}
          </button>
        </div>
      </form>
    </div>
  );
}
