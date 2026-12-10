import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar({ brand = 'WP Practical App', links = [] }) {
  const defaultLinks = [
    { to: '/', label: 'Home' },
    { to: '/exam', label: 'Exam Tasks' },
    { to: '/exp6', label: 'Exp 6' },
    { to: '/exp7', label: 'Exp 7' },
    { to: '/users', label: 'Fetch Data' },
    { to: '/contact', label: 'Form & State' },
  ];

  const navItems = links.length > 0 ? links : defaultLinks;

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <span className="brand">{brand}</span>
        <nav className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
