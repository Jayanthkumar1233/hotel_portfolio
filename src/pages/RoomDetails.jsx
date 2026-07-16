/* C:\Users\ADMIN\Desktop\Hotel\src\pages/RoomDetails.jsx */
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Users, BedDouble, Maximize, Eye, Sparkles, Check, ChevronLeft, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import RoomCard from '../components/RoomCard';
import { roomsData } from '../data/rooms';
import '../styles/RoomDetails.css';

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Find current room
  const room = roomsData.find((r) => r.id === id);

  // Scroll to top on id change
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIdx(0);
  }, [id]);

  if (!room) {
    return (
      <div className="container section text-center" style={{ minHeight: '60vh', paddingTop: '150px' }}>
        <h2 style={{ marginBottom: '1rem' }}>Room Not Found</h2>
        <p style={{ marginBottom: '2rem' }}>We were unable to locate the specified luxury room or suite.</p>
        <Link to="/rooms" className="btn btn-primary">
          Return to Rooms
        </Link>
      </div>
    );
  }

  const { name, price, size, capacity, bedType, view, status, badge, description, images, amenities } = room;

  // Filter out current room to display 3 similar rooms
  const similarRooms = roomsData
    .filter((r) => r.id !== id && (r.type === room.type || r.capacity >= room.capacity))
    .slice(0, 3);

  // Fallback similar rooms if empty
  const recommendedRooms = similarRooms.length > 0 
    ? similarRooms 
    : roomsData.filter(r => r.id !== id).slice(0, 3);

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Back button */}
      <div className="container" style={{ margin: '20px auto 0 auto' }}>
        <Link to="/rooms" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          <ChevronLeft size={16} /> Back to Rooms & Suites
        </Link>
      </div>

      <div className="container section" style={{ paddingTop: '10px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>{badge || 'Signature Collection'}</span>
          <h1 style={{ fontSize: '2.8rem', fontFamily: 'var(--font-serif)' }}>{name}</h1>
        </div>

        <div className="room-details-grid">
          {/* Left Column: Gallery & Details */}
          <div className="room-gallery-container">
            <div className="room-gallery-main-wrapper">
              <motion.img 
                key={activeImageIdx}
                src={images[activeImageIdx]} 
                alt={`${name} view ${activeImageIdx + 1}`} 
                className="room-gallery-main"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
            </div>
            
            <div className="room-gallery-thumbnails">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  className={`room-gallery-thumb-btn ${idx === activeImageIdx ? 'active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>

            <div className="room-details-body" style={{ marginTop: '2.5rem' }}>
              <div>
                <h3 className="room-details-section-title">The Sanctuary Experience</h3>
                <p style={{ fontSize: '1.05rem', lineHeight: '1.7', fontWeight: '300' }}>{description}</p>
              </div>

              <div>
                <h3 className="room-details-section-title">Suite Amenities</h3>
                <div className="room-details-amenities-grid">
                  {amenities.map((item, idx) => (
                    <div key={idx} className="room-details-amenity-item">
                      <Check size={16} className="gold-text-gradient" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="room-details-section-title">Policies & Operational Rules</h3>
                <div className="room-details-policies-list">
                  <div className="room-details-policy-item">
                    <ShieldAlert size={18} className="gold-text-gradient" style={{ marginTop: '2px' }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Check-in & Check-out Timings</strong>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Check-in commences from 3:00 PM. Check-out is requested prior to 12:00 PM (noon). Early arrivals and extended departures can be coordinated with the concierge department.</span>
                    </div>
                  </div>

                  <div className="room-details-policy-item">
                    <ShieldAlert size={18} className="gold-text-gradient" style={{ marginTop: '2px' }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Standard Cancellation Window</strong>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Standard cancellation is accommodated free of charge up to 48 hours prior to arrival. Signature suites require 7 days advance notice. Special prepaid packages are non-refundable.</span>
                    </div>
                  </div>

                  <div className="room-details-policy-item">
                    <ShieldAlert size={18} className="gold-text-gradient" style={{ marginTop: '2px' }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Identity Verification Policy</strong>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>In compliance with local government safety regulations, a valid government-issued photo ID (Aadhaar, Passport, or Driver's License) must be presented by all adults during check-in.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Booking Card */}
          <div>
            <GlassCard className="room-sidebar-card" hoverable={false}>
              <div className="sidebar-price-header">
                <span className="sidebar-price-number">${price}</span>
                <span className="sidebar-price-label"> / Night</span>
              </div>

              <div className="sidebar-details-table">
                <div className="sidebar-details-row">
                  <span className="sidebar-details-label">Capacity Limit</span>
                  <span className="sidebar-details-value">{capacity} Adults</span>
                </div>
                <div className="sidebar-details-row">
                  <span className="sidebar-details-label">Bed Type Configuration</span>
                  <span className="sidebar-details-value">{bedType}</span>
                </div>
                <div className="sidebar-details-row">
                  <span className="sidebar-details-label">Room Dimensions</span>
                  <span className="sidebar-details-value">{size} m²</span>
                </div>
                <div className="sidebar-details-row">
                  <span className="sidebar-details-label">Scenic View</span>
                  <span className="sidebar-details-value">{view}</span>
                </div>
                <div className="sidebar-details-row">
                  <span className="sidebar-details-label">Availability Status</span>
                  <span className="sidebar-details-value" style={{ color: status === 'Fully Booked' ? '#ff6b6b' : '#2ed573' }}>
                    {status}
                  </span>
                </div>
              </div>

              <div className="sidebar-details-table" style={{ borderTop: '1px solid var(--glass-border-light)', paddingTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>Taxes & Service Charges</span>
                  <span>+22% (10% Service + 12% Tax)</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>Cancellation Penalty</span>
                  <span>None (If canceled 48h prior)</span>
                </div>
              </div>

              {status === 'Fully Booked' ? (
                <button className="btn btn-disabled" disabled style={{ width: '100%' }}>
                  Fully Booked
                </button>
              ) : (
                <Link to={`/booking?room=${room.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                  Book This Room
                </Link>
              )}
            </GlassCard>
          </div>
        </div>

        {/* Similar Rooms Section */}
        <div className="similar-rooms-section">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
            Recommended Accommodations
          </h2>
          <div className="grid-3">
            {recommendedRooms.map((r) => (
              <RoomCard key={r.id} room={r} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
