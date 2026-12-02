import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const link = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : '');

  return (
    <div className="shell">
      <aside className={`sidebar ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        <h1 className="brand">Staffroom</h1>
        <nav aria-label="Main">
          <NavLink to="/" end className={link}>Dashboard</NavLink>
          <NavLink to="/employees" className={link}>Employees</NavLink>
          <NavLink to="/departments" className={link}>Departments</NavLink>
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>☰</button>
          <span className="spacer" />
          <span className="who">{user}</span>
          <button className="btn ghost" onClick={logout}>Log out</button>
        </header>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
