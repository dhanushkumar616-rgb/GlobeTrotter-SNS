import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';

function Profile() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card"
                    style={{ maxWidth: '600px', margin: '0 auto', padding: '40px' }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                        <div style={{
                            width: '100px', height: '100px', borderRadius: '50%', background: '#3b82f6',
                            color: 'white', fontSize: '3rem', fontWeight: 'bold', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto'
                        }}>
                            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <h1 style={{ marginBottom: '8px' }}>{user.name || 'Traveler'}</h1>
                        <p style={{ color: '#94a3b8' }}>{user.email}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', textAlign: 'center' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '12px' }}>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#34d399' }}>Active</div>
                            <div style={{ color: '#cbd5e1' }}>User Status</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '12px' }}>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b5cf6' }}>Member</div>
                            <div style={{ color: '#cbd5e1' }}>Since 2025</div>
                        </div>
                    </div>

                    <div style={{ marginTop: '40px' }}>
                        <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Account Settings</h3>
                        <div style={{ padding: '20px 0', color: '#94a3b8' }}>
                            <p>Edit Profile (Coming Soon)</p>
                            <p>Change Password (Coming Soon)</p>
                            <p>Notification Preferences (Coming Soon)</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
}

export default Profile;
