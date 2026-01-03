import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api';

function CreateTrip() {
    const [formData, setFormData] = useState({
        trip_name: '',
        start_date: '',
        end_date: '',
        description: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/trips', formData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create trip');
        }
    };

    return (
        <>
            <Navbar />
            <div className="container" style={{ maxWidth: '600px', marginTop: '60px' }}>
                <div className="glass-card" style={{ padding: '40px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Plan a New Adventure</h2>
                    {error && <div style={{ color: '#ef4444', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#cbd5e1' }}>Trip Name</label>
                            <input
                                type="text"
                                name="trip_name"
                                className="input-field"
                                placeholder="e.g., Summer in Italy"
                                value={formData.trip_name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#cbd5e1' }}>Start Date</label>
                                <input
                                    type="date"
                                    name="start_date"
                                    className="input-field"
                                    value={formData.start_date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#cbd5e1' }}>End Date</label>
                                <input
                                    type="date"
                                    name="end_date"
                                    className="input-field"
                                    value={formData.end_date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#cbd5e1' }}>Description</label>
                            <textarea
                                name="description"
                                className="input-field"
                                rows="4"
                                placeholder="Briefly describe your trip..."
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>
                        <button type="submit" className="btn-primary">Create Trip</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default CreateTrip;
