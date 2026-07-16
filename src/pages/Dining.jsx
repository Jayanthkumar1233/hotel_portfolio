/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Dining.jsx */
import { useState, useEffect } from 'react';
import { X, Calendar, Clock, Utensils, Download, Sparkles, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import Toast from '../components/Toast';
import '../styles/Dining.css';

export default function Dining() {
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedOutlet, setSelectedOutlet] = useState('');

  // Lock body scroll when table booking modal is open
  useEffect(() => {
    if (bookingOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [bookingOpen]);

  // Booking Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('2');
  const [requests, setRequests] = useState('');

  const diningOutlets = [
    {
      id: "letoile",
      title: "L'Etoile French Gastronomy",
      cuisine: "Modern French (Two Michelin Stars)",
      hours: "6:00 PM - 11:00 PM",
      dressCode: "Formal / Smart Elegant",
      dishes: "Lobster Thermidor, Black Truffle Soufflé, Pan-seared Foie Gras.",
      chefRec: "Executive Chef Livia Laurent's Signature 7-Course Degustation Menu.",
      dietary: "Vegetarian, Gluten-Free & Allergy-safe custom replacements.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      description: "An intimate culinary theater where classic techniques meet modern artistry. Guided by Chef Livia Laurent, L'Etoile presents seasonal tasting menus paired with rare vintages from our temperature-controlled cellar."
    },
    {
      id: "pavilion",
      title: "The Aurelia Grand Pavilion",
      cuisine: "International & Mediterranean",
      hours: "24 Hours (Breakfast, Lunch, Dinner)",
      dressCode: "Smart Casual",
      dishes: "Dry-aged Wagyu Ribeye, Saffron Seafood Risotto, Chilean Sea Bass.",
      chefRec: "Lagoon Catch of the Day baked in a herb salt crust.",
      dietary: "Vegan, Vegetarian, Gluten-Free, Halal options available.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      description: "A bright, airy shoreline dining room featuring open cooking theater stations. Watch master chefs prepare wood-fired artisanal flatbreads, hand-rolled pasta, and fresh seafood shucked straight from the lagoon bay."
    },
    {
      id: "aura",
      title: "Aura Rooftop Lounge Bar",
      cuisine: "Tapas, Caviar & Crafted Cocktails",
      hours: "5:00 PM - 2:00 AM",
      dressCode: "Elegant Casual / Evening wear",
      dishes: "Beluga Caviar Blinis, Wagyu Beef Sliders, Gold-leaf Macarons.",
      chefRec: "Aurelia Gold Martini paired with our ocean oysters board.",
      dietary: "Vegetarian, Vegan, Nut-free snack alternatives.",
      image: "https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&w=800&q=80",
      description: "Perched on the top floor overlooking the sunset bay, Aura is a sanctuary of high-end nightlife. Enjoy chill-out acoustic house sets while sipping bespoke cocktails crafted with local botanicals."
    },
    {
      id: "cafemari",
      title: "The Palm Café & Patisserie",
      cuisine: "Specialty Coffee, Tea & Artisan Pastries",
      hours: "7:00 AM - 8:00 PM",
      dressCode: "Casual Resort Wear",
      dishes: "Champagne Infused Macarons, Gold Flake Eclairs, Organic Matcha Lattes.",
      chefRec: "Freshly baked Pistachio Croissants with pour-over Geisha Coffee.",
      dietary: "Dairy-Free, Vegan and Sugar-free dessert substitutes.",
      image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
      description: "A tranquil botanic nook in the resort conservatory. Features an elite barista station presenting single-origin beans, premium Japanese teas, and daily artisan pastry trays baked at dawn."
    },
    {
      id: "poolside",
      title: "Lagoon Poolside Grill",
      cuisine: "Wood-Fired Seafood & Tropical Bar",
      hours: "11:00 AM - 9:00 PM",
      dressCode: "Casual Beachwear / Cover-ups",
      dishes: "Charcoal Grilled Rock Lobster, Jerk Spiced Tiger Prawns, Mango Carpaccio.",
      chefRec: "Lagoon Seafood Platter for two with our chilled Coconut Mojito.",
      dietary: "Gluten-Free, Vegetarian, Nut-Free.",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
      description: "Set right beside our infinite sky pool, this rustic grill serves fresh ocean treasures cooked over dry coconut husks. Unwind in floating pool beds with refreshing fruit juices and ice-cold spirits."
    }
  ];

  const handleDownloadMenu = (outletTitle) => {
    setToastMsg(`Menu PDF for ${outletTitle} downloaded successfully.`);
    setToastType('success');
  };

  const handleBookTableClick = (outletId) => {
    setSelectedOutlet(outletId);
    setBookingOpen(true);
  };

  const handleTableSubmit = (e) => {
    e.preventDefault();
    if (name && email && phone && date) {
      setBookingOpen(false);
      setToastMsg(`Table reserved successfully at ${diningOutlets.find(o => o.id === selectedOutlet).title} for ${guests} guests.`);
      setToastType('success');
      // Reset state
      setName('');
      setEmail('');
      setPhone('');
      setDate('');
      setRequests('');
    } else {
      setToastMsg('Please fill in all mandatory fields.');
      setToastType('error');
    }
  };

  return (
    <div>
      {/* Toast Notification */}
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Header Banner */}
      <section className="dining-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Culinary Artistry</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Fine Dining & Bars</h1>
        </motion.div>
      </section>

      {/* Outlets Listing */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="dining-grid">
          {diningOutlets.map((outlet, idx) => (
            <div key={outlet.id} className={`dining-item ${idx % 2 === 1 ? 'reversed' : ''}`}>
              <div className="dining-image-wrapper">
                <img src={outlet.image} alt={outlet.title} className="dining-img" />
              </div>

              <motion.div 
                className="dining-content"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
              >
                <span className="section-subtitle" style={{ fontSize: '0.8rem' }}>{outlet.cuisine}</span>
                <h3 className="dining-title">{outlet.title}</h3>
                <p>{outlet.description}</p>

                <div className="dining-details-grid">
                  <div className="dining-detail-row">
                    <span className="dining-detail-label">Hours of Operation</span>
                    <span className="dining-detail-value">{outlet.hours}</span>
                  </div>
                  <div className="dining-detail-row">
                    <span className="dining-detail-label">Dress Code Required</span>
                    <span className="dining-detail-value">{outlet.dressCode}</span>
                  </div>
                  <div className="dining-detail-row" style={{ gridColumn: 'span 2' }}>
                    <span className="dining-detail-label">Dietary Accommodations</span>
                    <span className="dining-detail-value">{outlet.dietary}</span>
                  </div>
                </div>

                <div className="dining-dishes">
                  <p><strong>Signature Dishes: </strong> {outlet.dishes}</p>
                  <p style={{ marginTop: '0.5rem' }}><strong>Chef recommends: </strong> {outlet.chefRec}</p>
                </div>

                <div className="dining-actions">
                  <button className="btn btn-primary" onClick={() => handleBookTableClick(outlet.id)}>
                    Reserve Table
                  </button>
                  <button className="btn btn-secondary" onClick={() => handleDownloadMenu(outlet.title)}>
                    <Download size={16} style={{ marginRight: '8px' }} /> Download Menu
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingOpen && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <GlassCard className="modal-card" hoverable={false}>
              <button className="modal-close-btn" onClick={() => setBookingOpen(false)} aria-label="Close modal">
                <X size={24} />
              </button>

              <h2 className="modal-title">Table Reservation</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '-1rem', marginBottom: '1.5rem' }}>
                Reserving at: {diningOutlets.find(o => o.id === selectedOutlet)?.title}
              </p>

              <form onSubmit={handleTableSubmit}>
                <div className="modal-form-grid">
                  <div className="modal-form-field span-2">
                    <label className="modal-form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="e.g. John Doe"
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
                      placeholder="john@example.com"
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
                    <label className="modal-form-label">Reservation Date</label>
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
                    <label className="modal-form-label">Select Hour</label>
                    <select 
                      className="glass-input"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                    >
                      <option value="17:00">5:00 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="21:00">9:00 PM</option>
                      <option value="22:00">10:00 PM</option>
                    </select>
                  </div>

                  <div className="modal-form-field span-2">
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
                      <option value="8">8+ Guests (Requires confirmation)</option>
                    </select>
                  </div>

                  <div className="modal-form-field span-2">
                    <label className="modal-form-label">Dietary Restrictions & Special Requests</label>
                    <textarea 
                      className="glass-input" 
                      rows={3} 
                      placeholder="Specify any severe allergies, cake requests or seating preferences..."
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Confirm Table Booking
                </button>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
