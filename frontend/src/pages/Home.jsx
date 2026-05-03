import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [doctors, setDoctors] = useState([]);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/doctor/approved').then(res => {
            if (res.data.success) setDoctors(res.data.data);
        });
    }, []);

    const logout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <div style={styles.container}>
            <div style={styles.navbar}>
                <h2>DocApp</h2>
                <div style={styles.navLinks}>
                    <span>Hello, {user.fullName}</span>
                    <button style={styles.navBtn}
                        onClick={() => navigate('/appointments')}>My Appointments</button>
                    <button style={styles.navBtn}
                        onClick={() => navigate('/apply-doctor')}>Apply as Doctor</button>
                    {user.role === 'ADMIN' && (
                        <button style={styles.navBtn}
                            onClick={() => navigate('/admin')}>Admin Panel</button>
                    )}
                    <button style={{...styles.navBtn, background: '#ff4d4f'}}
                        onClick={logout}>Logout</button>
                </div>
            </div>

            <div style={styles.content}>
                <h3>Available Doctors</h3>
                <div style={styles.grid}>
                    {doctors.length === 0 && <p>No approved doctors yet.</p>}
                    {doctors.map(doc => (
                        <div key={doc.id} style={styles.card}>
                            <h4>{doc.fullName}</h4>
                            <p>Specialization: {doc.specialization}</p>
                            <p>Experience: {doc.experience}</p>
                            <p>Fees: ₹{doc.fees}</p>
                            <p>Timings: {doc.timings}</p>
                            <button style={styles.button}
                                onClick={() => navigate(`/appointments?doctorId=${doc.id}`)}>
                                Book Appointment
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f2f5' },
    navbar: { background: 'white', padding: '15px 30px', display: 'flex',
              justifyContent: 'space-between', alignItems: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    navLinks: { display: 'flex', gap: '10px', alignItems: 'center' },
    navBtn: { padding: '8px 15px', background: '#1890ff', color: 'white',
              border: 'none', borderRadius: '5px', cursor: 'pointer' },
    content: { padding: '30px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px', marginTop: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    button: { padding: '8px 15px', background: '#52c41a', color: 'white',
              border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }
};

export default Home;