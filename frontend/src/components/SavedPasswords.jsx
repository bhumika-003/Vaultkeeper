import { useEffect, useState } from 'react';
import { api } from '../api';
import { PixelAvatar } from './PixelArt';

export default function SavedPasswords() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [revealed, setRevealed] = useState({});
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ text: '', ok: true });

  const load = async () => {
    setLoading(true);
    try {
      setItems(await api(`/api/passwords?source=${encodeURIComponent(q)}`));
    } catch (e) {
      setMsg({ text: e.message, ok: false });
    }
    setLoading(false);
  };
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [q]);

  const reveal = async (id) => (await api(`/api/passwords/${id}/reveal`)).password;

  const show = async (id) => {
    try {
      const p = await reveal(id);
      setRevealed(r => ({ ...r, [id]: p }));
    } catch (e) {
      setMsg({ text: e.message, ok: false });
    }
  };
  const hide = (id) => setRevealed(r => {
    const n = { ...r };
    delete n[id];
    return n;
  });
  const copy = async (id) => {
    try {
      const p = revealed[id] ?? await reveal(id);
      await navigator.clipboard.writeText(p);
      setMsg({ text: 'Password copied', ok: true });
    } catch (e) {
      setMsg({ text: e.message, ok: false });
    }
  };
  const del = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api(`/api/passwords/${id}`, { method: 'DELETE' });
      setMsg({ text: 'Entry deleted', ok: true });
      load();
    } catch (e) {
      setMsg({ text: e.message, ok: false });
    }
  };

  return (
    <>
      <h2 className="page-title">Saved Passwords</h2>
      <input
        className="search"
        placeholder="Search by source..."
        value={q}
        onChange={e => setQ(e.target.value)}
      />
      {msg.text && (
        <p className={`msg ${msg.ok ? 'info' : 'error'}`} role="status">{msg.text}</p>
      )}
      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p>{q ? 'No password saved for that source.' : 'No passwords saved yet.'}</p>
      ) : (
        <>
          <p className="count">{items.length} {items.length === 1 ? 'entry' : 'entries'}</p>
          <div className="grid">
            {items.map(it => (
              <div className="card" key={it._id}>
                <div className="card-body">
                  <div className="entry-head">
                    <PixelAvatar seed={it.source} size={64} />
                    <div>
                      <h3 className="src">{it.source}</h3>
                      <p className="user">{it.username}</p>
                    </div>
                  </div>
                  <div className="pwbox">{revealed[it._id] ?? '●●●●●●'}</div>
                  <div className="actions">
                    {revealed[it._id]
                      ? <button onClick={() => hide(it._id)}>Hide</button>
                      : <button onClick={() => show(it._id)}>Show</button>}
                    <button className="btn-alt" onClick={() => copy(it._id)}>Copy</button>
                    <button className="btn-danger" onClick={() => del(it._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
