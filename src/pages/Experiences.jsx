/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Experiences.jsx */
import { useState } from 'react';
import { Clock, Sparkles, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import Toast from '../components/Toast';
import { experiencesData } from '../data/experiences';
import '../styles/Experiences.css';

export default function Experiences() {
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedExp, setSelectedExp] = useState(null);

  // Enquiry Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');

  const handleEnquireClick = (exp) => {
    setSelectedExp(exp);
    setEnquiryOpen(true);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (name && email && phone && date) {
      setEnquiryOpen(false);
      setToastMsg(`Enquiry submitted successfully for ${selectedExp.title}. Our events coordinator will contact you within 12 hours.`);
      setToastType('success');
      // Reset
      setName('');
      setEmail('');
      setPhone('');
      setDate('');
      setGuests('2');
      setNotes('');
    } else {
      setToastMsg('Please complete all required fields.');
      setToastType('error');
    }
  };

  return (
    <div>
      {/* Toast Notification */}
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Header Banner */}
      <section className="experiences-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Exclusives</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Signature Experiences</h1>
        </motion.div>
      </section>

      {/* Experiences Grid */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="experience-card-grid">
          {experiencesData.map((exp, idx) => (
            <GlassCard key={exp.id} className="experience-detail-card" delay={idx * 0.05} style={{ padding: 0 }}>
              <div className="experience-card-img-wrapper">
                <img src={exp.image} alt={exp.title} className="experience-card-img" />
                <div className="experience-card-price-tag">
                  From ${exp.price}
                </div>
              </div>

              <div className="experience-card-content">
                <h3 className="experience-card-title">{exp.title}</h3>
                <p className="experience-card-desc">{exp.description}</p>
                
                <div className="experience-card-meta">
                  <div>
                    <Clock size={14} style={{ marginRight: '6px', verticalAlign: 'middle', color: 'var(--accent-gold)' }} />
                    <span>Duration: <strong>{exp.duration}</strong></span>
                  </div>
                  <div>
                    <span>Inclusions: <strong>{exp.inclusions.length} activities</strong></span>
                  </div>
                </div>

                <div style={{ flexGrow: 0 }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Experience Highlights:</h4>
                  <ul className="experience-card-inclusions">
                    {exp.inclusions.slice(0, 3).map((inc, i) => (
                      <li key={i} className="experience-card-inclusion-item">
                        <Sparkles size={12} className="experience-card-inclusion-icon" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', marginTop: 'auto' }}
                  onClick={() => handleEnquireClick(exp)}
                >
                  Book / Enquire
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {enquiryOpen && selectedExp && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <GlassCard className="modal-card" hoverable={false}>
              <button className="modal-close-btn" onClick={() => setEnquiryOpen(false)} aria-label="Close modal">
                <X size={24} />
              </button>

              <h2 className="modal-title">Experience Booking Enquiry</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '-1rem', marginBottom: '1.5rem' }}>
                Enquiring about: {selectedExp.title}
              </p>

              <form onSubmit={handleEnquirySubmit}>
                <div className="modal-form-grid">
                  <div className="modal-form-field span-2">
                    <label className="modal-form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="e.g. Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="modal-form-field">
                    <label className="modal-form-label">Email Address</label>
                    <input 
                      type="email" 
                      className="glass-input" 
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="modal-form-field">
                    <label className="modal-form-label">Mobile Number</label>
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
                    <label className="modal-form-label">Preferred Date</label>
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
                    <label className="modal-form-label">Number of Guests</label>
                    <select 
                      className="glass-input"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="10">10+ Guests</option>
                    </select>
                  </div>

                  <div className="modal-form-field span-2">
                    <label className="modal-form-label">Special Inclusions or Custom Requests</label>
                    <textarea 
                      className="glass-input" 
                      rows={3} 
                      placeholder="Mention any custom itinerary, dietary guidelines or timing arrangements..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Submit Experience Request
                </button>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
