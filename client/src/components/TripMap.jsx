import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default marker icon missing assets
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Simple coordinate dictionary for demo purposes
const cityCoordinates = {
    'Paris': [48.8566, 2.3522],
    'London': [51.5074, -0.1278],
    'New York': [40.7128, -74.0060],
    'Tokyo': [35.6762, 139.6503],
    'Dubai': [25.2048, 55.2708],
    'Singapore': [1.3521, 103.8198],
    'Sydney': [-33.8688, 151.2093],
    'Rome': [41.9028, 12.4964],
    'Barcelona': [41.3851, 2.1734],
    'Amsterdam': [52.3676, 4.9041],
    'Berlin': [52.5200, 13.4050],
    'San Francisco': [37.7749, -122.4194]
};

// New component to center map on markers
function MapUpdater({ centers }) {
    const map = useMap();
    useEffect(() => {
        if (centers.length > 0) {
            const bounds = L.latLngBounds(centers);
            map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
        }
    }, [centers, map]);
    return null;
}

function TripMap({ destinations }) {
    // Default center (World)
    const defaultPosition = [20, 0];

    // Augment destinations with mock coords if missing
    const markers = destinations.map(d => {
        const coords = cityCoordinates[d.city_name] || null;
        return { ...d, coords };
    }).filter(d => d.coords !== null);

    const positions = markers.map(m => m.coords);

    return (
        <div className="glass-card" style={{ height: '400px', padding: '0', overflow: 'hidden', marginBottom: '30px' }}>
            <MapContainer center={defaultPosition} zoom={2} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {markers.map((marker, idx) => (
                    <Marker key={idx} position={marker.coords}>
                        <Popup>
                            <strong>{marker.city_name}</strong><br />
                            {new Date(marker.arrival_date).toLocaleDateString()}
                        </Popup>
                    </Marker>
                ))}

                <MapUpdater centers={positions} />
            </MapContainer>
        </div>
    );
}

export default TripMap;
