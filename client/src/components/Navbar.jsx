import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login'; // Force full reload to clear state
    };

    return (
        <nav style={{
            padding: '16px 24px',
            background: 'rgba(15, 23, 42, 0.95)', // Slightly more opaque
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <Link to="/dashboard" style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none' }}>
                GlobeTrotter
            </Link>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <Link to="/dashboard" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>My Trips</Link>
                <Link to="/calendar" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Calendar</Link>
                <Link to="/community" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Community</Link>
                <Link to="/create-trip" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem', textDecoration: 'none' }}>+ New Trip</Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Link to="/profile" style={{ textDecoration: 'none' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', cursor: 'pointer' }}>
                            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                    </Link>
                    <button onClick={handleLogout} style={{ background: 'transparent', color: '#94a3b8', fontSize: '0.9rem', cursor: 'pointer', border: 'none' }}>Logout</button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
