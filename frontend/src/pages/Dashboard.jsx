import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { PixelLock } from '../components/PixelArt';

export default function Dashboard() {
  const nav = useNavigate();
  const lock = () => {
    sessionStorage.removeItem('token');
    nav('/');
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <PixelLock size={32} />
          <span>VaultKeeper</span>
        </div>
        <NavLink to="/dashboard" end>View Passwords</NavLink>
        <NavLink to="/dashboard/add">Add / Update Password</NavLink>
        <NavLink to="/dashboard/verify">Verify Master Password</NavLink>
        <p className="session">Vault unlocked. It ends 15 minutes after you unlock.</p>
        <button className="lock" onClick={lock}>Lock Vault (Exit)</button>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
