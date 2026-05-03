import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

function DoctorAppointments() {
    const [appointments, setAppointments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/appointment/doctor').then(res => {
            if (res.data.success) setAppointments(res.data.data);
        });
    }, []);

    const updateStatus = async (id, status) => {
        await axios.put(`/appointment/status/${id}?status=${status}`);
        setAppointments(appointments.map(apt =>
            apt.id === id ? { ...apt, status } : apt
        ));
    };

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <button onClick={() => navigate('/')}>← Back</button>
                <h2>Patient Appointments</h2>
                <div style={styles.grid}>
                    {appointments.length === 0 && <p>No appointments.</p>}
                    {appointments.map(apt => (
                        <div key={apt.id} style={styles.card}>
                            <p>Patient: {apt.user?.fullName}</p>
                            <p>Date: {apt.date}</p>
                            <p>Status: <strong>{apt.status}</strong></p>
                            {apt.status === 'pending' && (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button style={styles.approveBtn}
                                        onClick={() => updateStatus(apt.id, 'approved')}>
                                        Approve
                                    </button>
                                    <button style={styles.rejectBtn}
                                        onClick={() => updateStatus(apt.id, 'rejected')}>
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f2f5' },
    content: { padding: '30px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px', marginTop: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    approveBtn: { padding: '8px 12px', background: '#52c41a', color: 'white',
                  border: 'none', borderRadius: '5px', cursor: 'pointer' },
    rejectBtn: { padding: '8px 12px', background: '#ff4d4f', color: 'white',
                 border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default DoctorAppointments;