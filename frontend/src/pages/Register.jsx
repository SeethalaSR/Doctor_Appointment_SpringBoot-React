import React, { useState } from 'react';
import axios from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
    const [form, setForm] = useState({
        fullName: '', email: '', password: '', phone: '', role: 'PATIENT'
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post('/auth/register', form);
            if (res.data.success) {
                setMessage('Registered! Redirecting...');
                setTimeout(() => navigate('/login'), 1500);
            }
        } catch (err) {
            setMessage('Registration failed');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2>Register</h2>
                {message && <p>{message}</p>}
                <input style={styles.input} name="fullName"
                    placeholder="Full Name" onChange={handleChange} />
                <input style={styles.input} name="email"
                    placeholder="Email" onChange={handleChange} />
                <input style={styles.input} name="password" type="password"
                    placeholder="Password" onChange={handleChange} />
                <input style={styles.input} name="phone"
                    placeholder="Phone" onChange={handleChange} />
                <select style={styles.input} name="role" onChange={handleChange}>
                    <option value="PATIENT">Patient</option>
                    <option value="ADMIN">Admin</option>
                </select>
                <button style={styles.button} onClick={handleSubmit}>Register</button>
                <p>Already have account? <Link to="/login">Login</Link></p>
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
              border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }
};

export default Register;