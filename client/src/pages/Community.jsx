import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';

function Community() {
    return (
        <>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>GlobeTrotter Community</h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Connect with fellow travelers and share your adventures.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                    {/* Mock Posts */}
                    {[1, 2, 3].map(i => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card"
                            style={{ padding: '24px' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#64748b', marginRight: '12px' }}></div>
                                <div>
                                    <div style={{ fontWeight: 'bold' }}>Fellow Traveler {i}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>2 hours ago</div>
                                </div>
                            </div>
                            <div style={{ height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                📷 Photo Placeholder
                            </div>
                            <h3 style={{ marginBottom: '8px' }}>Just returned from an amazing trip!</h3>
                            <p style={{ color: '#cbd5e1' }}>Found some hidden gems in Kyoto. Can't wait to go back. Check out my itinerary if you're planning a visit!</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Community;
