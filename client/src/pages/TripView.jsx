import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import TripMap from '../components/TripMap'; // Import Map
import api from '../api';

function TripView() {
    const { id } = useParams();
    const [trip, setTrip] = useState(null);
    const [destinations, setDestinations] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [showAddDest, setShowAddDest] = useState(false);
    const [newDest, setNewDest] = useState({ city_name: '', country_name: '', arrival_date: '', departure_date: '' });

    const [showAddActivity, setShowAddActivity] = useState(null); // destinationId or null
    const [newActivity, setNewActivity] = useState({ name: '', type: 'Sightseeing', cost: '', activity_date: '' });

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const [tripRes, destRes, actRes] = await Promise.all([
                api.get(`/api/trips/${id}`),
                api.get(`/api/trips/${id}/destinations`),
                api.get(`/api/trips/${id}/activities`)
            ]);
            setTrip(tripRes.data);
            setDestinations(destRes.data);
            setActivities(actRes.data);
        } catch (err) {
            console.error("Failed to load trip data", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddDestination = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/api/trips/${id}/destinations`, newDest);
            setShowAddDest(false);
            setNewDest({ city_name: '', country_name: '', arrival_date: '', departure_date: '' });
            fetchData();
        } catch (err) {
            alert("Failed to add destination");
        }
    };

    const handleAddActivity = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/api/destinations/${showAddActivity}/activities`, newActivity);
            setShowAddActivity(null);
            setNewActivity({ name: '', type: 'Sightseeing', cost: '', activity_date: '' });
            fetchData();
        } catch (err) {
            alert("Failed to add activity");
        }
    };

    if (loading) return <div style={{ color: '#94a3b8', padding: '20px' }}>Loading...</div>;
    if (!trip) return <div style={{ color: '#ef4444', padding: '20px' }}>Trip not found</div>;

    const totalCost = activities.reduce((sum, act) => sum + Number(act.cost), 0);

    return (
        <>
            <Navbar />
            <div className="container" style={{ paddingBottom: '100px' }}>
                {/* Header */}
                <div className="glass-card" style={{ padding: '30px', marginBottom: '30px', marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>{trip.trip_name}</h1>
                        <p style={{ color: '#94a3b8', marginTop: '8px' }}>
                            {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                        </p>
                        <p style={{ marginTop: '12px' }}>{trip.description}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>Total Estimated Cost</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#34d399', marginBottom: '8px' }}>${totalCost.toFixed(2)}</div>
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(window.location.href);
                                alert("Trip link copied to clipboard!");
                            }}
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                border: '1px solid var(--glass-border)',
                                color: 'white',
                                padding: '6px 12px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            🔗 Share Trip
                        </button>
                    </div>
                </div>

                {/* Map Section */}
                <TripMap destinations={destinations} />

                {/* Content */}
                <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>

                    {/* Main Timeline */}
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0 }}>Itinerary</h2>
                            <button onClick={() => setShowAddDest(true)} className="btn-primary" style={{ width: 'auto', padding: '8px 16px' }}>+ Add Stop</button>
                        </div>

                        {/* Add Destination Form */}
                        {showAddDest && (
                            <motion.div
                                className="glass-card"
                                style={{ padding: '20px', marginBottom: '24px', border: '1px solid #3b82f6' }}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                            >
                                <form onSubmit={handleAddDestination}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                        <input className="input-field" placeholder="City" value={newDest.city_name} onChange={e => setNewDest({ ...newDest, city_name: e.target.value })} required />
                                        <input className="input-field" placeholder="Country" value={newDest.country_name} onChange={e => setNewDest({ ...newDest, country_name: e.target.value })} />
                                        <input type="date" className="input-field" value={newDest.arrival_date} onChange={e => setNewDest({ ...newDest, arrival_date: e.target.value })} required />
                                        <input type="date" className="input-field" value={newDest.departure_date} onChange={e => setNewDest({ ...newDest, departure_date: e.target.value })} required />
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save Stop</button>
                                        <button type="button" onClick={() => setShowAddDest(false)} style={{ background: 'transparent', color: '#94a3b8', padding: '8px 16px', border: '1px solid #475569', borderRadius: '8px' }}>Cancel</button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* Stops List */}
                        {destinations.map((dest, index) => (
                            <motion.div
                                key={dest.id}
                                className="glass-card"
                                style={{ padding: '0', marginBottom: '24px', overflow: 'hidden' }}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div style={{ padding: '20px', background: 'rgba(59, 130, 246, 0.1)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Stop {index + 1}: {dest.city_name}, {dest.country_name}</h3>
                                        <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '4px' }}>
                                            {new Date(dest.arrival_date).toLocaleDateString()} - {new Date(dest.departure_date).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <button onClick={() => setShowAddActivity(dest.id)} style={{ background: '#3b82f6', color: 'white', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem' }}>+ Add Activity</button>
                                </div>

                                {/* Activities for this destination */}
                                <div style={{ padding: '20px' }}>
                                    {/* Add Activity Form */}
                                    {showAddActivity === dest.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            style={{ marginBottom: '20px', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', overflow: 'hidden' }}
                                        >
                                            <form onSubmit={handleAddActivity}>
                                                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                                                    <input className="input-field" placeholder="Activity Name" value={newActivity.name} onChange={e => setNewActivity({ ...newActivity, name: e.target.value })} required />
                                                    <select className="input-field" value={newActivity.type} onChange={e => setNewActivity({ ...newActivity, type: e.target.value })}>
                                                        <option>Sightseeing</option>
                                                        <option>Food</option>
                                                        <option>Adventure</option>
                                                        <option>Relaxation</option>
                                                    </select>
                                                    <input type="number" className="input-field" placeholder="Cost" value={newActivity.cost} onChange={e => setNewActivity({ ...newActivity, cost: e.target.value })} />
                                                </div>
                                                <input type="datetime-local" className="input-field" style={{ marginBottom: '12px' }} value={newActivity.activity_date} onChange={e => setNewActivity({ ...newActivity, activity_date: e.target.value })} required />
                                                <div style={{ display: 'flex', gap: '12px' }}>
                                                    <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '6px 16px' }}>Save</button>
                                                    <button type="button" onClick={() => setShowAddActivity(null)} style={{ background: 'transparent', color: '#94a3b8' }}>Cancel</button>
                                                </div>
                                            </form>
                                        </motion.div>
                                    )}

                                    {activities.filter(a => a.destination_id === dest.id).length === 0 ? (
                                        <div style={{ color: '#64748b', fontStyle: 'italic' }}>No activities planned yet.</div>
                                    ) : (
                                        <div style={{ display: 'grid', gap: '12px' }}>
                                            {activities.filter(a => a.destination_id === dest.id).map(act => (
                                                <div key={act.id} style={{ display: 'flex', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                                                    <div style={{ marginRight: '16px', fontSize: '1.5rem' }}>
                                                        {act.type === 'Food' ? '🍽️' : act.type === 'Adventure' ? '🧗' : '📷'}
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <div style={{ fontWeight: '500' }}>{act.name}</div>
                                                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{new Date(act.activity_date).toLocaleString()}</div>
                                                    </div>
                                                    <div style={{ fontWeight: 'bold', color: '#cbd5e1' }}>${Number(act.cost).toFixed(2)}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}

                        {destinations.length === 0 && !showAddDest && (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
                                <p>No stops added yet. Add a destination to start planning!</p>
                            </div>
                        )}

                    </div>

                    {/* Sidebar / Stats */}
                    <div style={{ width: '300px' }}>
                        <div className="glass-card" style={{ padding: '20px' }}>
                            <h3>Trip Summary</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span>Stops</span>
                                <span>{destinations.length}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span>Activities</span>
                                <span>{activities.length}</span>
                            </div>
                            <hr style={{ borderColor: 'var(--glass-border)', margin: '16px 0' }} />
                            <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                                Managed by GlobeTrotter
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default TripView;
