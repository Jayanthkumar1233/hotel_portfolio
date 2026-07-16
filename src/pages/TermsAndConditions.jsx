/* C:\Users\ADMIN\Desktop\Hotel\src\pages/TermsAndConditions.jsx */
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

export default function TermsAndConditions() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Legal Agreement</span>
          <h1 className="gold-text-gradient" style={{ marginBottom: '2rem', fontSize: '3rem' }}>Terms & Conditions</h1>
          
          <GlassCard hoverable={false} style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p><strong>Effective Date: July 16, 2026</strong></p>
            
            <p>
              By accessing this website or securing a reservation at The Aurelia Grand, you agree to comply with and be bound by the following terms, conditions, and regulations governing resort stays.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>1. Booking Reservations</h3>
            <p>
              Room reservations must be backed by a valid credit card. The customer reserves the room for the stated arrival and departure dates. Any modifications to stay schedules must be coordinated and approved in writing.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>2. Cancellation & Prepayments</h3>
            <p>
              Cancellations conform to our cancellation window policies (48 hours for standard rooms, 7 days for signature suites). Early checkouts or late cancellations trigger standard booking penalties. Pre-paid seasonal packages are non-refundable.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>3. House Rules & Liability</h3>
            <p>
              Guests are liable for any damages to suite interiors, artworks, and resort facilities beyond standard wear and tear. Smoking inside suite chambers is strictly forbidden and triggers immediate deep-cleaning penalties of USD 500.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>4. Governing Law</h3>
            <p>
              These terms are governed and construed in accordance with regional hotel lodging laws. Any disputes arising from resort services fall under the exclusive jurisdiction of the regional courts.
            </p>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  );
}
