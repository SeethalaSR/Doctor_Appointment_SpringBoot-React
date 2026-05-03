import React, { useState } from 'react';
import axios from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('/auth/login', form);
            if (res.data.success) {
                localStorage.setItem('token', res.data.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.data));
                navigate('/');
            }
        } catch (err) {
            setError('Invalid credentials');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2>Login</h2>
                {error && <p style={styles.error}>{error}</p>}
                <input style={styles.input} name="email" placeholder="Email"
                    onChange={handleChange} />
                <input style={styles.input} name="password" type="password"
                    placeholder="Password" onChange={handleChange} />
                <button style={styles.button} onClick={handleSubmit}>Login</button>
                <p>No account? <Link to="/register">Register</Link></p>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', justifyContent: 'center',
                 alignItems: 'center', height: '100vh', background: '#f0f2f5' },
    card: { background: 'white', padding: '40px', borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '350px',
            display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '10px', borderRadius: '5px',
             border: '1px solid #ddd', fontSize: '14px' },
    button: { padding: '10px', background: '#1890ff', color: 'white',
              border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' },
    error: { color: 'red', margin: 0 }
};

export default Login;