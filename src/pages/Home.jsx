/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Home.jsx */
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Users, BedDouble, ChevronRight, Sparkles, Waves, Flower2, Utensils, Crown, Compass, Plane, ShieldCheck, Clock, Award, Star } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import RoomCard from '../components/RoomCard';
import TestimonialCarousel from '../components/TestimonialCarousel';
import { roomsData } from '../data/rooms';
import { experiencesData } from '../data/experiences';

import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();
  
  // Availability Form State
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('2');
  const [childrenCount, setChildrenCount] = useState('0');
  const [rooms, setRooms] = useState('1');
  const [roomType, setRoomType] = useState('all');

  const today = new Date().toISOString().split('T')[0];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/booking', {
      state: {
        checkIn,
        checkOut,
        adults: parseInt(adults),
        children: parseInt(childrenCount),
        rooms: parseInt(rooms),
        roomType
      }
    });
  };

  // Animated Statistics Counter Logic
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  
  const [stats, setStats] = useState({
    years: 0,
    guests: 0,
    rooms: 0,
    awards: 0,
    satisfaction: 0
  });

  useEffect(() => {
    if (!isStatsInView) return;

    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const intervalTime = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(Math.round((15 / steps) * step), 15),
        guests: Math.min(Math.round((50000 / steps) * step), 50000),
        rooms: Math.min(Math.round((120 / steps) * step), 120),
        awards: Math.min(Math.round((25 / steps) * step), 25),
        satisfaction: Math.min(Math.round((98 / steps) * step), 98)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isStatsInView]);

  // Featured Rooms Selection (Select 3 distinct rooms)
  const featuredRooms = roomsData.filter(room => 
    room.id === 'deluxe-room' || room.id === 'premium-king' || room.id === 'royal-suite'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background" />
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-subtitle" style={{ color: 'var(--accent-gold-light)' }}>The Aurelia Grand</span>
          <h1 className="hero-quote">Dive into a World of Creative Luxury</h1>
          <p className="hero-desc">
            Discover a destination where timeless elegance, thoughtful hospitality, and exceptional comfort come together to create experiences beyond imagination.
          </p>
          <div className="hero-actions">
            <Link to="/rooms" className="btn btn-primary">Explore Our Rooms</Link>
            <Link to="/booking" className="btn btn-secondary">Book Your Stay</Link>
          </div>
        </motion.div>
      </section>

      {/* Booking Availability Form */}
      <div className="availability-container">
        <GlassCard className="availability-card" hoverable={false}>
          <form onSubmit={handleSearchSubmit} className="availability-grid">
            <div className="availability-field">
              <label className="availability-label">Check-in</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="date" 
                  className="glass-input" 
                  min={today}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="availability-field">
              <label className="availability-label">Check-out</label>
              <input 
                type="date" 
                className="glass-input" 
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>

            <div className="availability-field">
              <label className="availability-label">Adults</label>
              <select 
                className="glass-input" 
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4 Adults</option>
              </select>
            </div>

            <div className="availability-field">
              <label className="availability-label">Children</label>
              <select 
                className="glass-input" 
                value={childrenCount}
                onChange={(e) => setChildrenCount(e.target.value)}
              >
                <option value="0">No Children</option>
                <option value="1">1 Child</option>
                <option value="2">2 Children</option>
                <option value="3">3 Children</option>
              </select>
            </div>

            <div className="availability-field">
              <label className="availability-label">Room Type</label>
              <select 
                className="glass-input" 
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
              >
                <option value="all">All Suites</option>
                <option value="room">Deluxe Rooms</option>
                <option value="suite">Luxury Suites</option>
                <option value="villa">Private Villas</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Check Availability
            </button>
          </form>
        </GlassCard>
      </div>

      {/* Welcome Section */}
      <section className="section container">
        <div className="welcome-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle">Exquisite Welcome</span>
            <h2 className="section-title">Designed for Comfort. Defined by Elegance.</h2>
            <p style={{ marginBottom: '1.5rem' }}>
              Welcome to The Aurelia Grand, where refined luxury meets heartfelt hospitality. Every space has been meticulously designed to offer serenity, sophistication, and effortless comfort, establishing a new paradigm in luxury escape.
            </p>
            <p style={{ marginBottom: '2rem' }}>
              Nestled along the pristine gold coast beachfront, our resort is a sanctuary of peace where the sounds of the ocean meet the gentle rustle of palms. Here, every guest request is anticipated, and every moment is crafted into an unforgettable memory.
            </p>
            <Link to="/about" className="btn btn-secondary">
              Our Story <ChevronRight size={16} style={{ marginLeft: '5px' }} />
            </Link>
          </motion.div>

          <div className="welcome-images">
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" alt="Resort Facade" className="welcome-img welcome-img-large" />
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" alt="Resort Lobby" className="welcome-img" />
            <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80" alt="Resort Spa" className="welcome-img" />
          </div>
        </div>
      </section>

      {/* Luxury Highlights Section */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Exclusive Facilities</span>
            <h2 className="section-title">The Pillars of Luxury</h2>
            <p className="section-desc">Experience hospitality beyond expectation with our world-class amenities designed to cater to your every desire.</p>
          </div>

          <div className="highlights-grid">
            {[
              { title: 'Elegant Suites', desc: 'Crafted with premium silk bedding, Italian marble bathrooms and smart controls.', icon: Crown },
              { title: 'Personalized Service', desc: 'A dedicated elite butler assigned to fulfill your requests 24 hours a day.', icon: Sparkles },
              { title: 'Michelin Dining', desc: 'Exceptional French and international gastronomy prepared by award-winning chefs.', icon: Utensils },
              { title: 'Aurelia Spa', desc: 'Indulge in organic botanical therapies, steam baths and customized massages.', icon: Flower2 },
              { title: 'Infinity Pool', desc: 'Heated oceanfront pool with private daybeds, food and drink service.', icon: Waves },
              { title: 'Premium Beach', desc: 'Absolute private bay area reserved exclusively for hotel guests.', icon: Compass },
              { title: 'VIP Chauffeur', desc: 'Complimentary airport terminal transfers in our private electric sedan fleet.', icon: Plane },
              { title: 'Assistance', desc: 'Full concierge desk and travel planners available at any hour.', icon: Clock }
            ].map((item, idx) => (
              <GlassCard key={idx} className="highlight-card" delay={idx * 0.05}>
                <div className="highlight-icon-wrapper">
                  <item.icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-desc">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="section container">
        <div className="section-header">
          <span className="section-subtitle">Accommodation</span>
          <h2 className="section-title">Featured Suites & Villas</h2>
          <p className="section-desc">Discover our handpicked collection of luxury suites and private pool villas, designed for ultimate comfort and privacy.</p>
        </div>

        <div className="grid-3">
          {featuredRooms.map((room, idx) => (
            <RoomCard key={room.id} room={room} delay={idx * 0.1} />
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '3.5rem' }}>
          <Link to="/rooms" className="btn btn-secondary">
            View All Rooms & Suites
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section with Counters */}
      <section ref={statsRef} className="section why-choose-us">
        <div className="container">
          <div className="why-grid">
            <div>
              <span className="section-subtitle" style={{ color: 'var(--accent-gold)' }}>Unmatched Quality</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Why Choose The Aurelia Grand?</h2>
              <p style={{ color: 'var(--text-primary)', opacity: 0.9, fontStyle: 'italic', fontSize: '1.15rem', marginBottom: '2rem' }}>
                “Luxury is not simply seen here—it is felt in every thoughtful detail.”
              </p>
              
              <ul className="why-list">
                {[
                  { title: "Exceptional Comfort", desc: "Hypoallergenic Egyptian linens, pillow menu, and soundproofing." },
                  { title: "Bespoke Interiors", desc: "Designed by award-winning architects with curated local art pieces." },
                  { title: "Personal Concierge", desc: "24/7 guest service to coordinate dining, yacht trips, or sightseeing." },
                  { title: "World-Class Dining", desc: "Two Michelin-starred L'Etoile and organic garden-to-table dining." },
                  { title: "Ultimate Privacy", desc: "Gated entry, security escorts, and private suites keyless paths." },
                  { title: "Impeccable Hygiene", desc: "Hospital-grade air filtration and chemical-free premium sanitization." }
                ].map((item, idx) => (
                  <li key={idx} className="why-item">
                    <ShieldCheck className="why-icon" size={20} />
                    <div>
                      <h4 className="why-item-title">{item.title}</h4>
                      <p className="why-item-desc">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Statistics Counters */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <GlassCard className="stat-card">
                  <span className="stat-number">{stats.years}+</span>
                  <span className="stat-label">Years of Hospitality</span>
                </GlassCard>
                <GlassCard className="stat-card">
                  <span className="stat-number">{(stats.guests / 1000).toFixed(0)}k+</span>
                  <span className="stat-label">Happy Guests</span>
                </GlassCard>
                <GlassCard className="stat-card">
                  <span className="stat-number">{stats.rooms}</span>
                  <span className="stat-label">Luxury Rooms</span>
                </GlassCard>
                <GlassCard className="stat-card">
                  <span className="stat-number">{stats.awards}</span>
                  <span className="stat-label">Global Awards</span>
                </GlassCard>
              </div>
              <GlassCard className="stat-card" style={{ textAlign: 'center' }}>
                <span className="stat-number">{stats.satisfaction}%</span>
                <span className="stat-label">Guest Satisfaction Rating</span>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Experiences Showcase */}
      <section className="section container">
        <div className="section-header">
          <span className="section-subtitle">Exclusives</span>
          <h2 className="section-title">Signature Resort Experiences</h2>
          <p className="section-desc">Create moments that linger in the memory forever with our curated guest activities and packages.</p>
        </div>

        <div className="experience-showcase">
          {experiencesData.slice(0, 3).map((exp, idx) => (
            <div key={exp.id} className={`experience-row ${idx % 2 === 1 ? 'reversed' : ''}`}>
              <div className="experience-img-wrapper">
                <img src={exp.image} alt={exp.title} className="experience-img" />
              </div>
              <motion.div 
                className="experience-content"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="section-subtitle" style={{ fontSize: '0.8rem' }}>Duration: {exp.duration}</span>
                <h3 className="experience-title">{exp.title}</h3>
                <p>{exp.description}</p>
                <ul className="experience-inclusions">
                  {exp.inclusions.map((inc, i) => (
                    <li key={i} className="experience-inclusion-item">
                      <Sparkles className="experience-inclusion-icon" size={14} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1rem' }}>
                  <span style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)' }}>From ${exp.price}</span>
                  <Link to="/experiences" className="btn btn-primary" style={{ padding: '10px 22px', fontSize: '0.8rem' }}>
                    Reserve Experience
                  </Link>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Reviews</span>
            <h2 className="section-title">Voices of Our Guests</h2>
            <p className="section-desc">Read about the exceptional experiences and memories shared by our distinguished guests.</p>
          </div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="section container">
        <GlassCard className="promo-banner" hoverable={false}>
          <span className="section-subtitle" style={{ color: 'var(--accent-gold)' }}>Limited Invitation</span>
          <h2 className="promo-title">The Aurelia Grand Anniversary Privilege</h2>
          <p className="promo-desc">
            Celebrate our 15th anniversary of hospitality. Book any of our private pool villas or royal penthouse suites for 3 nights or more and receive a complimentary private shoreline candlelight dinner and spa retreat credit.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/offers" className="btn btn-primary">View Special Offers</Link>
            <Link to="/booking" className="btn btn-secondary">Claim Anniversary Offer</Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
