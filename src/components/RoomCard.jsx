/* C:\Users\ADMIN\Desktop\Hotel\src\components\RoomCard.jsx */
import { Link } from 'react-router-dom';
import { Users, BedDouble, Maximize } from 'lucide-react';
import GlassCard from './GlassCard';
import '../styles/RoomCard.css';

export default function RoomCard({ room, delay = 0 }) {
  const { id, name, price, size, capacity, bedType, status, badge, shortDescription, images } = room;

  // Determine badge styling based on room status
  const getStatusBadge = () => {
    switch (status) {
      case 'Available':
        return <span className="badge badge-success">Available</span>;
      case 'Only 1 Room Left':
      case 'Only 2 Rooms Left':
        return <span className="badge badge-danger">{status}</span>;
      case 'Fully Booked':
        return <span className="badge badge-danger">Fully Booked</span>;
      default:
        return null;
    }
  };

  return (
    <GlassCard className="room-card" delay={delay}>
      <div className="room-card-image-wrapper">
        {badge && (
          <div className="room-card-badge">
            <span className="badge badge-gold">{badge}</span>
          </div>
        )}
        <img src={images[0]} alt={name} className="room-card-img" />
        <div className="room-card-price-tag">
          ${price}<span>/night</span>
        </div>
      </div>

      <div className="room-card-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <h3 className="room-card-name">{name}</h3>
          {getStatusBadge()}
        </div>
        <p className="room-card-desc">{shortDescription}</p>

        <div className="room-card-specs">
          <div className="room-card-spec-item">
            <Users size={16} className="gold-text-gradient" />
            <span>{capacity} Guests</span>
          </div>
          <div className="room-card-spec-item">
            <BedDouble size={16} className="gold-text-gradient" />
            <span>{bedType.split(' ')[0]} bed</span>
          </div>
          <div className="room-card-spec-item">
            <Maximize size={16} className="gold-text-gradient" />
            <span>{size} m²</span>
          </div>
        </div>

        <div className="room-card-actions">
          <Link to={`/rooms/${id}`} className="btn btn-secondary" style={{ padding: '8px 0', fontSize: '0.8rem' }}>
            Details
          </Link>
          {status === 'Fully Booked' ? (
            <button className="btn btn-disabled" disabled style={{ padding: '8px 0', fontSize: '0.8rem' }}>
              Full
            </button>
          ) : (
            <Link to={`/booking?room=${id}`} className="btn btn-primary" style={{ padding: '8px 0', fontSize: '0.8rem' }}>
              Book Now
            </Link>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
