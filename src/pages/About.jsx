/* C:\Users\ADMIN\Desktop\Hotel\src\pages/About.jsx */
import { Compass, Eye, ShieldCheck, Leaf, Droplet, Sun, Users, Award, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import '../styles/About.css';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const hotelInfo = [
    { label: "Established Year", value: "2011" },
    { label: "Total Rooms & Suites", value: "120 (60 Rooms, 60 Suites)" },
    { label: "Michelin Gastronomy", value: "3 Restaurants & 2 Rooftop Bars" },
    { label: "Conference Facilities", value: "1 Grand Ballroom, 4 Boardrooms" },
    { label: "Wellness Infrastructure", value: "Aurelia Spa, 2 Pools, Yoga Deck" },
    { label: "Parking Policy", value: "Complimentary Valet Parking & EV Stations" },
    { label: "Check-in / Check-out", value: "Check-in: 3:00 PM | Check-out: 12:00 PM" },
    { label: "Languages Spoken", value: "English, French, Spanish, Japanese, Mandarin" },
    { label: "Accessibility Facilities", value: "Fully ADA Accessible Rooms & Elevators" },
    { label: "Pet Policy", value: "Small Dogs allowed (up to 10kg) in specific suites" },
    { label: "Cancellation Window", value: "48 Hours prior to arrival (Standard bookings)" },
    { label: "Smoking Regulation", value: "Strictly Non-Smoking (Designated lounges only)" }
  ];

  const team = [
    { name: "Lord Arthur Sterling", role: "General Manager", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=400&q=80" },
    { name: "Chef Livia Laurent", role: "Executive Chef", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=400&q=80" },
    { name: "Sophia Mercer", role: "Guest Relations Manager", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=400&q=80" },
    { name: "Dr. Hiroshi Sato", role: "Wellness Director", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=400&q=80" },
    { name: "Clara Dupont", role: "Events Director", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=400&q=80" }
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className="about-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Our Heritage</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">The Aurelia Grand</h1>
        </motion.div>
      </section>

      {/* Hotel Story Section */}
      <section className="section container">
        <div className="about-story-grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle">The Story</span>
            <h2 className="section-title">Where Every Stay Becomes an Extraordinary Story</h2>
            <p style={{ marginBottom: '1.5rem' }}>
              Founded in 2011, The Aurelia Grand was born from a vision to establish a coastal sanctuary that elevates hospitality into an art form. Drawing inspiration from classical European architecture and combining it with sleek modern resort aesthetics, our hotel serves as a canvas for tranquil escapism.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Every structural arch, marble hallway, and garden path has been designed to channel tranquility. Over the past decade and a half, we have welcomed dignitaries, artists, and families, providing each guest with an envelope of privacy, attention, and unmatched comfort.
            </p>
            <p>
              We believe that true luxury is not loud or ostentatious. Instead, it is the silent coordination of thoughtful details—the temperature of the room when you step in, the custom scent of organic lavender, and the chef knowing your preferred palate before you sit down.
            </p>
          </motion.div>

          <div className="about-story-img-wrapper">
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80" alt="Lobby Lounge View" className="about-story-img" />
          </div>
        </div>

        {/* Mission and Vision cards */}
        <div className="mission-vision-container">
          <GlassCard className="mission-vision-card">
            <Compass size={40} className="mission-vision-icon" />
            <h2>Our Mission</h2>
            <p>
              “To create meaningful stays through exceptional comfort, personalized service, responsible luxury, and genuine hospitality.”
            </p>
          </GlassCard>

          <GlassCard className="mission-vision-card">
            <Eye size={40} className="mission-vision-icon" />
            <h2>Our Vision</h2>
            <p>
              “To become the preferred destination for travellers who value elegance, privacy, comfort, and memorable experiences.”
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Philosophy</span>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-desc">The principles that guide our daily pursuit of hospitality excellence.</p>
          </div>

          <div className="values-grid">
            {[
              { title: "Guest-First Hospitality", desc: "Prioritizing the emotional comfort, ease, and unique desires of every single visitor." },
              { title: "Excellence", desc: "Executing every service, menu choice, and cleaning protocol to absolute perfection." },
              { title: "Integrity", desc: "Operating with honesty, transparency, and a commitment to protecting guest privacy." },
              { title: "Respect", desc: "Fostering inclusive warmth for guests of all cultures, backgrounds, and abilities." },
              { title: "Sustainability", desc: "Implementing intelligent, eco-friendly systems to protect our local coastal bay environment." },
              { title: "Privacy", desc: "Enforcing rigorous confidentiality controls and pathways for complete tranquility." },
              { title: "Attention to Detail", desc: "Understanding that the smallest interactions form the foundation of great memories." },
              { title: "Cultural Appreciation", desc: "Showcasing local artisan talent, regional ingredients, and historic storytelling." }
            ].map((value, idx) => (
              <GlassCard key={idx} className="value-card" delay={idx * 0.05}>
                <ShieldCheck size={26} className="gold-text-gradient" />
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Information Sheet */}
      <section className="section container info-sheet-container">
        <div className="section-header">
          <span className="section-subtitle">Specifications</span>
          <h2 className="section-title">Hotel Directory & Policies</h2>
          <p className="section-desc">Quick operational reference details, check-in timelines, and community rules.</p>
        </div>

        <GlassCard className="info-sheet-grid" hoverable={false}>
          {hotelInfo.map((info, idx) => (
            <div key={idx} className="info-sheet-item">
              <span className="info-sheet-label">{info.label}</span>
              <span className="info-sheet-value">{info.value}</span>
            </div>
          ))}
        </GlassCard>
      </section>

      {/* Leadership Team Section */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">The Curators</span>
            <h2 className="section-title">Our Hospitality Leadership</h2>
            <p className="section-desc">Meet the team of hospitality visionaries who direct our signature guest experiences.</p>
          </div>

          <div className="team-grid">
            {team.map((member, idx) => (
              <GlassCard key={idx} className="team-card" delay={idx * 0.05} style={{ padding: 0 }}>
                <div className="team-img-wrapper">
                  <img src={member.photo} alt={member.name} className="team-img" />
                </div>
                <div className="team-content">
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="section container">
        <div className="section-header">
          <span className="section-subtitle">Responsible Luxury</span>
          <h2 className="section-title">Sustainability Initiatives</h2>
          <p className="section-desc">How we balance world-class luxury with responsible stewardship of our natural surroundings.</p>
        </div>

        <div className="sustainability-grid">
          <GlassCard className="sustainability-card">
            <Sun size={32} className="gold-text-gradient" />
            <h3 className="sustainability-title">Energy Conservation</h3>
            <p>
              Our resort is equipped with smart automated in-room sensors, smart LED grids, and on-site solar panels, cutting carbon emissions by 40% while preserving seamless guest comfort.
            </p>
          </GlassCard>

          <GlassCard className="sustainability-card">
            <Droplet size={32} className="gold-text-gradient" />
            <h3 className="sustainability-title">Water Stewardship</h3>
            <p>
              We run a closed-loop graywater system to irrigate our extensive botanical gardens and collect rainwater to feed our zen fountains, minimizing freshwater intake.
            </p>
          </GlassCard>

          <GlassCard className="sustainability-card">
            <Leaf size={32} className="gold-text-gradient" />
            <h3 className="sustainability-title">Zero Single-Use Plastics</h3>
            <p>
              From custom glass-bottled spring water shunts to organic bamboo toiletry canisters, we have eliminated single-use plastics from all hotel operations.
            </p>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
