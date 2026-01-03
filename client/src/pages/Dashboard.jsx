import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import api from '../api';

function Dashboard() {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const res = await api.get(`/trips/${user.id}`);
                setTrips(res.data);
            } catch (err) {
                console.error("Failed to fetch trips", err);
            } finally {
                setLoading(false);
            }
        };

        if (user.id) fetchTrips();
    }, [user.id]);

    return (
        <>
            <Navbar />
            <div className="container">
                <header style={{ marginBottom: '40px', marginTop: '20px' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Your Adventures</h1>
                    <p style={{ color: '#94a3b8' }}>Manage your upcoming and past journeys.</p>
                </header>

                {loading ? (
                    <div style={{ color: '#94a3b8' }}>Loading your map...</div>
                ) : trips.length === 0 ? (
                    <motion.div
                        className="glass-card"
                        style={{ padding: '60px', textAlign: 'center' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🌍</div>
                        <h3>No trips planned yet</h3>
                        <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Start planning your next dream vacation today.</p>
                        <Link to="/create-trip" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px' }}>Plan a Trip</Link>
                    </motion.div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                        {trips.map((trip, i) => (
                            <Link to={`/trip/${trip.id}`} key={trip.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <motion.div
                                    className="glass-card"
                                    style={{ display: 'block', padding: '24px' }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ scale: 1.03, rotate: 1 }}
                                >
                                    <div style={{ marginBottom: '16px', height: '120px', background: 'linear-gradient(45deg, #3b82f6, #06b6d4)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                        ✈️
                                    </div>
                                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.25rem' }}>{trip.trip_name}</h3>
                                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>
                                        {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                                    </p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>View Details →</span>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default Dashboard;
