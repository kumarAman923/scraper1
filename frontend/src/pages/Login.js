// frontend/src/pages/Login.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm]     = useState({ email:'', password:'' });
  const [error, setError]   = useState('');
  const { login }           = useAuth();
  const navigate            = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await API.post('/auth/login', form);
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input style={styles.input} placeholder="Email"
          value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input style={styles.input} type="password" placeholder="Password"
          value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <button style={styles.btn} onClick={handleSubmit}>Login</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', marginTop:'60px' },
  card:      { background:'#fff', padding:'32px', borderRadius:'12px',
               boxShadow:'0 2px 12px rgba(0,0,0,0.1)', width:'360px' },
  input:     { display:'block', width:'100%', padding:'10px', margin:'10px 0',
               borderRadius:'6px', border:'1px solid #ddd', fontSize:'14px',
               boxSizing:'border-box' },
  btn:       { width:'100%', padding:'12px', background:'#ff6600', color:'#fff',
               border:'none', borderRadius:'6px', fontSize:'16px', cursor:'pointer' },
  error:     { color:'red', fontSize:'13px' },
};