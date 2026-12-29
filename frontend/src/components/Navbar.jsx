import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link nav-link-active' : 'nav-link';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            LF
          </span>
          <span className="brand-text">Campus Lost &amp; Found</span>
        </NavLink>
        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/browse" className={linkClass}>
            Browse Items
          </NavLink>
          <NavLink to="/report" className={linkClass}>
            Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
