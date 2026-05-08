// frontend/src/pages/Register.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Register() {
  const [form, setForm]   = useState({ username:'', email:'', password:'' });
  const [msg, setMsg]     = useState('');
  const [error, setError] = useState('');
  const navigate          = useNavigate();

  const handleSubmit = async () => {
    try {
      await API.post('/auth/register', form);
      setMsg('Registered! Redirecting...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Register</h2>
        {error && <p style={{ color:'red' }}>{error}</p>}
        {msg   && <p style={{ color:'green' }}>{msg}</p>}
        <input style={styles.input} placeholder="Username"
          value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
        <input style={styles.input} placeholder="Email"
          value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input style={styles.input} type="password" placeholder="Password"
          value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <button style={styles.btn} onClick={handleSubmit}>Register</button>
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
};