import React, { useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

function ApplyDoctor() {
    const [form, setForm] = useState({
        fullName: '', email: '', phone: '', address: '',
        specialization: '', experience: '', fees: '', timings: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post('/doctor/apply', form);
            setMessage(res.data.message);
            if (res.data.success) setTimeout(() => navigate('/'), 1500);
        } catch (err) {
            setMessage('Something went wrong');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2>Apply as Doctor</h2>
                {message && <p>{message}</p>}
                {['fullName','email','phone','address',
                  'specialization','experience','fees','timings'].map(field => (
                    <input key={field} style={styles.input} name={field}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        onChange={handleChange} />
                ))}
                <button style={styles.button} onClick={handleSubmit}>Submit</button>
                <button style={styles.backBtn} onClick={() => navigate('/')}>Back</button>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', justifyContent: 'center',
                 alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' },
    card: { background: 'white', padding: '40px', borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '400px',
            display: 'flex', flexDirection: 'column', gap: '12px' },
    input: { padding: '10px', borderRadius: '5px',
             border: '1px solid #ddd', fontSize: '14px' },
    button: { padding: '10px', background: '#1890ff', color: 'white',
              border: 'none', borderRadius: '5px', cursor: 'pointer' },
    backBtn: { padding: '10px', background: '#grey', border: '1px solid #ddd',
               borderRadius: '5px', cursor: 'pointer' }
};

export default ApplyDoctor;