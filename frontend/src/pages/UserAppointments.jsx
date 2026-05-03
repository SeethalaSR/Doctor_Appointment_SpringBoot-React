import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useNavigate, useSearchParams } from 'react-router-dom';

function UserAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [date, setDate] = useState('');
    const [message, setMessage] = useState('');
    const [searchParams] = useSearchParams();
    const doctorId = searchParams.get('doctorId');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/appointment/user').then(res => {
            if (res.data.success) setAppointments(res.data.data);
        });
    }, []);

    const bookAppointment = async () => {
        if (!doctorId || !date) {
            setMessage('Please select a date');
            return;
        }
        try {
            const res = await axios.post(
                `/appointment/book?doctorId=${doctorId}&date=${date}`);
            setMessage(res.data.message);
            if (res.data.success) setTimeout(() => navigate('/'), 1500);
        } catch (err) {
            setMessage('Booking failed');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <button onClick={() => navigate('/')}>← Back</button>
                <h2>My Appointments</h2>

                {doctorId && (
                    <div style={styles.bookCard}>
                        <h3>Book Appointment</h3>
                        {message && <p>{message}</p>}
                        <input type="date" style={styles.input}
                            onChange={e => setDate(e.target.value)} />
                        <button style={styles.button} onClick={bookAppointment}>
                            Confirm Booking
                        </button>
                    </div>
                )}

                <div style={styles.grid}>
                    {appointments.length === 0 && <p>No appointments found.</p>}
                    {appointments.map(apt => (
                        <div key={apt.id} style={styles.card}>
                            <p>Doctor: {apt.doctor?.fullName}</p>
                            <p>Date: {apt.date}</p>
                            <p>Status: <strong>{apt.status}</strong></p>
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
    bookCard: { background: 'white', padding: '20px', borderRadius: '8px',
                marginBottom: '20px', display: 'flex', flexDirection: 'column',
                gap: '10px', maxWidth: '300px' },
    input: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd' },
    button: { padding: '10px', background: '#1890ff', color: 'white',
              border: 'none', borderRadius: '5px', cursor: 'pointer' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }
};

export default UserAppointments;