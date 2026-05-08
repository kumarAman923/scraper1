// frontend/src/components/Navbar.js
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>HN Stories</Link>
      <div>
        {user ? (
          <>
            <Link to="/bookmarks" style={styles.link}>Bookmarks</Link>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"    style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav:   { display:'flex', justifyContent:'space-between', alignItems:'center',
           padding:'12px 24px', background:'#ff6600', color:'#fff' },
  brand: { color:'#fff', fontWeight:'bold', fontSize:'20px', textDecoration:'none' },
  link:  { color:'#fff', marginRight:'16px', textDecoration:'none' },
  btn:   { background:'transparent', border:'1px solid #fff', color:'#fff',
           padding:'6px 12px', cursor:'pointer', borderRadius:'4px' },
};