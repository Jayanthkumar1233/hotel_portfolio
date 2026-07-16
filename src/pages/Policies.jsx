/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Policies.jsx */
import { ShieldCheck, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

export default function Policies() {
  const policies = [
    { title: "Booking & Reservation Policy", desc: "A valid credit card is required to secure all bookings. The cardholder's name must match the guest name on the reservation. For signature suites and villas, a 50% deposit may be requested at booking." },
    { title: "Standard Cancellation & Refunds", desc: "Cancellations made 48 hours or more prior to arrival (calculated from 3:00 PM check-in) incur no penalty. Cancellations within 48 hours are subject to a one-night fee. Signature suites and villas require 7 days notice. Non-refundable packages are ineligible for cash refunds." },
    { title: "Check-in / Check-out Windows", desc: "Check-in time is from 3:00 PM. Check-out is requested by 12:00 PM (noon). Early arrivals and late departures must be coordinated in advance and are subject to availability and nominal hourly tariffs." },
    { title: "Government Identification Policy", desc: "According to local lodging safety laws, all adult guests must present a valid government-issued photo ID (Passport for international travelers, or National ID/Aadhaar/Driver's License for domestic citizens) upon check-in. Aadhaar details are optional and handled securely." },
    { title: "Child & Extra Bed Policies", desc: "Children under 12 stay complimentary when sharing parent bed frames. Baby cribs are complimentary on request. Extra guest beds are subject to a daily USD 100 tariff (inclusive of gourmet breakfast)." },
    { title: "Pet Accommodation Rules", desc: "We welcome small dogs (under 10kg) in specific Garden suites and Lagoon villas. A one-time deep cleaning tariff of USD 150 is charged. Pets must remain on leashes in public resort gardens." },
    { title: "Smoking Policy", desc: "The Aurelia Grand is a strictly non-smoking property inside all suite interiors, balconies, and indoor dining venues. Violation triggers a deep-cleaning fine of USD 500. Designated smoking lounges are available." },
    { title: "Visitor & Security Regulations", desc: "Non-registered guests are welcomed in public restaurant areas until 11:00 PM. Overnight visitors must be registered at reception with valid identification documents. Keyless paths and gated entry guarantee guest security." }
  ];

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Header Banner */}
      <section className="about-header" style={{ backgroundImage: "linear-gradient(rgba(4,7,20,0.5), rgba(4,7,20,0.85)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80')" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Hotel Guidelines</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Resort Policies</h1>
        </motion.div>
      </section>

      {/* Policies grid list */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="section-header">
          <span className="section-subtitle">Rules of Stay</span>
          <h2 className="section-title">Enforcing Comfort, Safety, and Trust</h2>
          <p className="section-desc">Our policies are formulated to protect guest privacy, guarantee safety, and maintain the serene standards of our luxury environment.</p>
        </div>

        <div className="grid-2">
          {policies.map((pol, idx) => (
            <GlassCard key={idx} className="value-card" delay={idx * 0.05} style={{ padding: '2rem', textAlign: 'left', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                <ShieldCheck className="gold-text-gradient" size={22} />
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>{pol.title}</h3>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{pol.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
