import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav>
      <Link to="/" className="brand">GoldMate</Link>
      <NavLink to="/">Compare</NavLink>
      <NavLink to="/stores">Stores</NavLink>
      <NavLink to="/trends">Trends</NavLink>
      {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      <span className="spacer" />
      {user
        ? <><span>{user.name}</span><button type="button" onClick={logout}>Logout</button></>
        : <><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>}
    </nav>
  );
}
