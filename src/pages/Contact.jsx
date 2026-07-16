/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Contact.jsx */
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Info, Plane, Train, Landmark } from 'lucide-react';
import { motion } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import Toast from '../components/Toast';
import '../styles/Contact.css';

export default function Contact() {
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [enquiryType, setEnquiryType] = useState('reservation');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState('email');
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) {
      setToastMsg('Please consent to our data privacy terms before submitting.');
      setToastType('error');
      return;
    }

    if (name && email && phone && subject && message) {
      setToastMsg('Your message was successfully transmitted. Our guest relations desk will reply within 4 hours.');
      setToastType('success');
      
      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setCountry('');
      setCity('');
      setEnquiryType('reservation');
      setSubject('');
      setMessage('');
      setContactMethod('email');
      setConsent(false);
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
      <section className="contact-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Connect With Us</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Contact Aurelia</h1>
        </motion.div>
      </section>

      {/* Grid: Form & Info */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="contact-grid">
          {/* Contact Form Column */}
          <GlassCard className="contact-form-card" hoverable={false}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>Send An Enquiry</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                <div className="contact-field span-2">
                  <label className="contact-label">Full Name *</label>
                  <input 
                    type="text" 
                    className="glass-input" 
                    placeholder="e.g. Robert Smith" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label className="contact-label">Email Address *</label>
                  <input 
                    type="email" 
                    className="glass-input" 
                    placeholder="robert@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label className="contact-label">Mobile Number *</label>
                  <input 
                    type="tel" 
                    className="glass-input" 
                    placeholder="+1 (555) 000-0000" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label className="contact-label">Country of Residence</label>
                  <input 
                    type="text" 
                    className="glass-input" 
                    placeholder="e.g. United Kingdom" 
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>

                <div className="contact-field">
                  <label className="contact-label">City</label>
                  <input 
                    type="text" 
                    className="glass-input" 
                    placeholder="e.g. London" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                <div className="contact-field span-2">
                  <label className="contact-label">Enquiry Category</label>
                  <select 
                    className="glass-input"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                  >
                    <option value="reservation">Suite Reservations</option>
                    <option value="events">Weddings & Banquets</option>
                    <option value="corporate">Corporate Event Contracts</option>
                    <option value="careers">Hospitality Careers</option>
                    <option value="feedback">Guest Feedback</option>
                  </select>
                </div>

                <div className="contact-field span-2">
                  <label className="contact-label">Subject *</label>
                  <input 
                    type="text" 
                    className="glass-input" 
                    placeholder="What is your enquiry about?" 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="contact-field span-2">
                  <label className="contact-label">Message Details *</label>
                  <textarea 
                    className="glass-input" 
                    rows={4} 
                    placeholder="Please type your message here in detail..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <div className="contact-field span-2">
                  <label className="contact-label">Preferred Contact Method</label>
                  <div className="contact-radio-group">
                    <label className="contact-radio-item">
                      <input 
                        type="radio" 
                        name="method" 
                        value="email" 
                        checked={contactMethod === 'email'}
                        onChange={() => setContactMethod('email')}
                      />
                      <span>Email Message</span>
                    </label>
                    <label className="contact-radio-item">
                      <input 
                        type="radio" 
                        name="method" 
                        value="phone" 
                        checked={contactMethod === 'phone'}
                        onChange={() => setContactMethod('phone')}
                      />
                      <span>Phone Call</span>
                    </label>
                  </div>
                </div>

                <div className="contact-field span-2" style={{ marginTop: '0.5rem' }}>
                  <label className="contact-checkbox-item">
                    <input 
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      required
                    />
                    <span>I consent to having this website store and process my submitted enquiry details in compliance with GDPR privacy policies. *</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Submit Enquiry
              </button>
            </form>

            <div className="contact-privacy-note">
              <Info size={14} style={{ verticalAlign: 'middle', marginRight: '6px', color: 'var(--accent-gold)' }} />
              <strong>Privacy Notice:</strong> Government-issued identification details may be requested securely during booking confirmation or check-in, according to applicable hotel policies and local regulations.
            </div>
          </GlassCard>

          {/* Contact Info Sidebar Column */}
          <div className="contact-info-sidebar">
            <GlassCard className="contact-directory-card" hoverable={false}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--accent-gold)', marginBottom: '1.25rem' }}>Contact Directory</h2>
              <div className="contact-directory-list">
                <div className="contact-directory-item">
                  <MapPin size={18} className="contact-directory-icon" />
                  <div>
                    <span className="contact-directory-title">Resort Address</span>
                    <span className="contact-directory-val">100 Aurelia Boulevard, Oceanview Crescent, Grand Lagoon</span>
                  </div>
                </div>

                <div className="contact-directory-item">
                  <Phone size={18} className="contact-directory-icon" />
                  <div>
                    <span className="contact-directory-title">Phone & Fax Contact</span>
                    <span className="contact-directory-val">
                      General Desk: +1 (800) 555-AURELIA<br />
                      Reservations: +1 (800) 555-7788<br />
                      Fax Department: +1 (800) 555-9900
                    </span>
                  </div>
                </div>

                <div className="contact-directory-item">
                  <Mail size={18} className="contact-directory-icon" />
                  <div>
                    <span className="contact-directory-title">Email Communications</span>
                    <span className="contact-directory-val">
                      Guest Services: concierge@aureliagrand.com<br />
                      Reservations: reservations@aureliagrand.com<br />
                      Event Bookings: events@aureliagrand.com
                    </span>
                  </div>
                </div>

                <div className="contact-directory-item">
                  <Clock size={18} className="contact-directory-icon" />
                  <div>
                    <span className="contact-directory-title">Reception Timings</span>
                    <span className="contact-directory-val">
                      Front Desk: 24/7 Service Desk<br />
                      Reservations Call Center: 8:00 AM - 10:00 PM EST daily
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Google Map Mock Layout */}
            <div className="mock-map-card">
              <div className="mock-map-overlay">
                <span className="section-subtitle" style={{ fontSize: '0.75rem' }}>Satellite Navigation</span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', margin: '0.25rem 0' }}>The Aurelia Grand Location</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>100 Aurelia Boulevard, Grand Lagoon</p>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.7rem', marginTop: '0.75rem' }}>
                  Open GPS Navigation
                </a>
              </div>
            </div>

            {/* Directions Card */}
            <GlassCard className="directions-card" hoverable={false}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--accent-gold)', marginBottom: '1.25rem' }}>Directions</h2>
              <div className="directions-tab-group">
                <div className="directions-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Plane size={16} className="gold-text-gradient" />
                    <h3 className="directions-title" style={{ margin: 0 }}>From Aurelia International Airport (AIA)</h3>
                  </div>
                  <p className="directions-desc">
                    Travel south on Highway 102 for 15 miles. Take exit 44 ( Lagoon Way ) and turn right. Drive 2 miles along the beachfront boulevard to reach our entrance. (Approx. 25 minutes)
                  </p>
                </div>

                <div className="directions-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Train size={16} className="gold-text-gradient" />
                    <h3 className="directions-title" style={{ margin: 0 }}>From Grand Station Central</h3>
                  </div>
                  <p className="directions-desc">
                    Board the Shoreline express taxi or grab an airport shuttle. Drive down Central Avenue toward Lagoon Coast. Continue straight for 3 miles. (Approx. 15 minutes)
                  </p>
                </div>

                <div className="directions-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Landmark size={16} className="gold-text-gradient" />
                    <h3 className="directions-title" style={{ margin: 0 }}>From Grand Lagoon Lighthouse</h3>
                  </div>
                  <p className="directions-desc">
                    We are situated 0.8 miles east of the historic lighthouse. Simply follow Oceanview Crescent straight until it merges into Aurelia Boulevard.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
}
