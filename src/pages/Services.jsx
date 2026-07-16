/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Services.jsx */
import { Sparkles, Compass, ShieldAlert, HeartHandshake, Waves, Flower2, Utensils, HelpCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

export default function Services() {
  const serviceItems = [
    { title: "24/7 Elite Butler Service", desc: "A personal butler allocated to each suite to unpack, coordinate dining, draw baths and arrange customized daily itineraries.", icon: Sparkles },
    { title: "VIP Airport Terminal Transfers", desc: "Complimentary pickup and drop-off in our private fleet of electric luxury sedans, loaded with custom drinks and high-speed Wi-Fi.", icon: Sparkles },
    { title: "Elite Concierge (Les Clefs d'Or)", desc: "Priority bookings for local events, private yacht charters, helicopter bay tours, and highly sought-after fine dining tables.", icon: Compass },
    { title: "Aurelia Rejuvenation Spa", desc: "Customized wellness packages, organic essential oil massages, hammam steam therapies, and outdoor beachfront meditation sessions.", icon: Flower2 },
    { title: "Michelin-Starred Dining", desc: "Exceptional modern French gastronomy and international shore grills prepared live by award-winning chefs in custom gazebos.", icon: Utensils },
    { title: "Scenic Infinity Pools & Bay", desc: "Access to our signature heated horizon pool and private beach bay equipped with gold cabanas, bar service and security.", icon: Waves },
    { title: "Valet & EV Supercharging", desc: "Secure 24-hour valet parking and fast electric vehicle superchargers available on-site for guest luxury cars.", icon: ShieldCheck },
    { title: "Laundry & Dry Cleaning", desc: "Express same-day organic laundry, dry cleaning, and steaming service delivered directly to your wardrobe by your butler.", icon: HeartHandshake }
  ];

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Header Banner */}
      <section className="about-header" style={{ backgroundImage: "linear-gradient(rgba(4,7,20,0.5), rgba(4,7,20,0.85)), url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80')" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Exquisite Assistance</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Guest Services</h1>
        </motion.div>
      </section>

      {/* Intro and grid */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="section-header">
          <span className="section-subtitle">What We Offer</span>
          <h2 className="section-title">Designed for Ease. Defined by Care.</h2>
          <p className="section-desc">Experience absolute tranquility as our professional hospitality staff manages every single detail of your visit.</p>
        </div>

        <div className="grid-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {serviceItems.map((item, idx) => (
            <GlassCard key={idx} className="highlight-card" delay={idx * 0.05} style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
              <div className="highlight-icon-wrapper" style={{ margin: '0 auto 1.5rem auto' }}>
                <item.icon size={26} strokeWidth={1.5} />
              </div>
              <h3 className="highlight-title" style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{item.title}</h3>
              <p className="highlight-desc" style={{ fontSize: '0.85rem' }}>{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
