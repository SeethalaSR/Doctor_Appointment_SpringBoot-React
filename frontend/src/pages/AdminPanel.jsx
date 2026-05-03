import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

function AdminPanel() {
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [tab, setTab] = useState('doctors');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/doctor/all').then(res => {
            if (res.data.success) setDoctors(res.data.data);
        });
        axios.get('/appointment/all').then(res => {
            if (res.data.success) setAppointments(res.data.data);
        });
    }, []);

    const updateDoctorStatus = async (id, status) => {
        await axios.put(`/doctor/status/${id}?status=${status}`);
        setDoctors(doctors.map(doc =>
            doc.id === id ? { ...doc, status } : doc
        ));
    };

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <button onClick={() => navigate('/')}>← Back</button>
                <h2>Admin Panel</h2>

                <div style={styles.tabs}>
                    <button style={tab === 'doctors' ? styles.activeTab : styles.tab}
                        onClick={() => setTab('doctors')}>Doctors</button>
                    <button style={tab === 'appointments' ? styles.activeTab : styles.tab}
                        onClick={() => setTab('appointments')}>Appointments</button>
                </div>

                {tab === 'doctors' && (
                    <div style={styles.grid}>
                        {doctors.length === 0 && <p>No doctor applications.</p>}
                        {doctors.map(doc => (
                            <div key={doc.id} style={styles.card}>
                                <h4>{doc.fullName}</h4>
                                <p>Specialization: {doc.specialization}</p>
                                <p>Status: <strong>{doc.status}</strong></p>
                                {doc.status === 'pending' && (
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button style={styles.approveBtn}
                                            onClick={() => updateDoctorStatus(doc.id, 'approved')}>
                                            Approve
                                        </button>
                                        <button style={styles.rejectBtn}
                                            onClick={() => updateDoctorStatus(doc.id, 'rejected')}>
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {tab === 'appointments' && (
                    <div style={styles.grid}>
                        {appointments.length === 0 && <p>No appointments.</p>}
                        {appointments.map(apt => (
                            <div key={apt.id} style={styles.card}>
                                <p>Patient: {apt.user?.fullName}</p>
                                <p>Doctor: {apt.doctor?.fullName}</p>
                                <p>Date: {apt.date}</p>
                                <p>Status: <strong>{apt.status}</strong></p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', background: '#f0f2f5' },
    content: { padding: '30px' },
    tabs: { display: 'flex', gap: '10px', margin: '20px 0' },
    tab: { padding: '10px 20px', border: '1px solid #ddd',
           borderRadius: '5px', cursor: 'pointer', background: 'white' },
    activeTab: { padding: '10px 20px', background: '#1890ff', color: 'white',
                 border: 'none', borderRadius: '5px', cursor: 'pointer' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    approveBtn: { padding: '8px 12px', background: '#52c41a', color: 'white',
                  border: 'none', borderRadius: '5px', cursor: 'pointer' },
    rejectBtn: { padding: '8px 12px', background: '#ff4d4f', color: 'white',
                 border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default AdminPanel;