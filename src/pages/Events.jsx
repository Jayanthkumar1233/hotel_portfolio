/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Events.jsx */
import { useState, useEffect } from 'react';
import { Sparkles, Calendar, Users, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import Toast from '../components/Toast';

export default function Events() {
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState('wedding');

  // Lock body scroll when event enquiry modal is open
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('100');
  const [notes, setNotes] = useState('');

  const venues = [
    {
      id: "ballroom",
      name: "The Aurelia Grand Ballroom",
      capacity: "500 Guests",
      facilities: "3D Projection Mapping, Concert-grade Sound System, Modular Stage, VIP Green Rooms.",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
      desc: "Our double-height ceiling ballroom represents absolute elegance. Features crystal chandeliers, customized staging, and modular walls to adapt from massive wedding banquets to global product launches."
    },
    {
      id: "pavilion",
      name: "Oceanfront Beach Pavilion",
      capacity: "150 Guests",
      facilities: "Scenic Ocean views, Floating timber deck, Sunset backdrop setup, Shore cocktail bars.",
      image: "https://images.unsplash.com/photo-1519225495810-7517c24a2e3a?auto=format&fit=crop&w=800&q=80",
      desc: "Exchange vows or toast to success with sand between your toes. Our private beach deck overlooks the sunset cove, making it a perfect spot for romantic beachfront receptions or evening cocktail parties."
    },
    {
      id: "boardrooms",
      name: "Executive Conference Boardrooms",
      capacity: "20 Guests each",
      facilities: "4K Screens, Symmetrical Gigabit Wifi, Executive coffee bar, Ergonomic seating.",
      image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
      desc: "Equipped with state-of-the-art videoconferencing and high-security details. Perfect for leadership summits, shareholder briefs, and private contract signing ceremonies."
    }
  ];

  const handleEnquireClick = (eventTypeName) => {
    setSelectedEvent(eventTypeName);
    setModalOpen(true);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (name && email && phone && date) {
      setModalOpen(false);
      setToastMsg(`Event enquiry submitted successfully. Our lead events coordinator will contact you shortly.`);
      setToastType('success');
      // Reset
      setName('');
      setEmail('');
      setPhone('');
      setDate('');
      setGuests('100');
      setNotes('');
    } else {
      setToastMsg('Please complete all mandatory fields.');
      setToastType('error');
    }
  };

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Toast Notification */}
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Header Banner */}
      <section className="about-header" style={{ backgroundImage: "linear-gradient(rgba(4,7,20,0.5), rgba(4,7,20,0.85)), url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80')" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Exquisite Gatherings</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Events & Weddings</h1>
        </motion.div>
      </section>

      {/* Venues Grid */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="section-header">
          <span className="section-subtitle">Our Spaces</span>
          <h2 className="section-title">An Incomparable Canvas for Every Milestone</h2>
          <p className="section-desc">From romantic beach vows to global summits, our elegant venues provide the technology, spacing, and catering to ensure absolute success.</p>
        </div>

        <div className="dining-grid">
          {venues.map((venue, idx) => (
            <div key={venue.id} className={`dining-item ${idx % 2 === 1 ? 'reversed' : ''}`}>
              <div className="dining-image-wrapper">
                <img src={venue.image} alt={venue.name} className="dining-img" />
              </div>

              <motion.div 
                className="dining-content"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="section-subtitle" style={{ fontSize: '0.8rem' }}>Capacity: {venue.capacity}</span>
                <h3 className="dining-title">{venue.name}</h3>
                <p>{venue.desc}</p>

                <div className="dining-details-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="dining-detail-row">
                    <span className="dining-detail-label">Included Facilities & AV</span>
                    <span className="dining-detail-value">{venue.facilities}</span>
                  </div>
                </div>

                <div className="dining-actions">
                  <button className="btn btn-primary" onClick={() => handleEnquireClick(venue.name)}>
                    Request Event Proposal
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <GlassCard className="modal-card" hoverable={false}>
              <button className="modal-close-btn" onClick={() => setModalOpen(false)} aria-label="Close modal">
                <X size={24} />
              </button>

              <h2 className="modal-title">Event Proposal Enquiry</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '-1rem', marginBottom: '1.5rem' }}>
                Booking Venue: {selectedEvent}
              </p>

              <form onSubmit={handleEnquirySubmit}>
                <div className="modal-form-grid">
                  <div className="modal-form-field span-2">
                    <label className="modal-form-label">Full Name *</label>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="e.g. Samuel Green"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="modal-form-field">
                    <label className="modal-form-label">Email Address *</label>
                    <input 
                      type="email" 
                      className="glass-input" 
                      placeholder="samuel@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="modal-form-field">
                    <label className="modal-form-label">Mobile Number *</label>
                    <input 
                      type="tel" 
                      className="glass-input" 
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="modal-form-field">
                    <label className="modal-form-label">Event Date *</label>
                    <input 
                      type="date" 
                      className="glass-input" 
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="modal-form-field">
                    <label className="modal-form-label">Guests Count *</label>
                    <select 
                      className="glass-input"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      <option value="20">Up to 20 guests</option>
                      <option value="50">20 - 50 guests</option>
                      <option value="150">50 - 150 guests</option>
                      <option value="300">150 - 300 guests</option>
                      <option value="500">300 - 500 guests</option>
                    </select>
                  </div>

                  <div className="modal-form-field span-2">
                    <label className="modal-form-label">Event Details & Specific Demands</label>
                    <textarea 
                      className="glass-input" 
                      rows={3} 
                      placeholder="Outline any special catering, custom layouts, or multi-day conference specifications..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Submit Proposal Request
                </button>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
