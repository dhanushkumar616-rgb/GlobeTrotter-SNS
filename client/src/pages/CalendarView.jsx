import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';

function CalendarView() {
    return (
        <>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px' }}>
                <header style={{ marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Trip Calendar</h1>
                    <p style={{ color: '#94a3b8' }}>Visualize your upcoming journeys.</p>
                </header>

                <div className="glass-card" style={{ padding: '40px', minHeight: '500px' }}>
                    {/* Mock Calendar Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' }}>
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} style={{ padding: '16px', textAlign: 'center', background: 'var(--glass-bg)', fontWeight: 'bold' }}>{day}</div>
                        ))}

                        {/* Mock Days */}
                        {Array.from({ length: 35 }).map((_, i) => (
                            <div key={i} style={{ padding: '16px', minHeight: '100px', background: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ marginBottom: '8px', color: '#64748b' }}>{i + 1}</div>
                                {i === 14 && (
                                    <div style={{ background: '#3b82f6', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>Paris Trip</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default CalendarView;
