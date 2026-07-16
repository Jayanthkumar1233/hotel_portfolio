/* C:\Users\ADMIN\Desktop\Hotel\src\pages/PrivacyPolicy.jsx */
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

export default function PrivacyPolicy() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="section container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Data Security</span>
          <h1 className="gold-text-gradient" style={{ marginBottom: '2rem', fontSize: '3rem' }}>Privacy Policy</h1>
          
          <GlassCard hoverable={false} style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p><strong>Effective Date: July 16, 2026</strong></p>
            
            <p>
              At The Aurelia Grand, we hold the privacy and security of our guests' data in the highest regard. This Privacy Policy details how we collect, process, secure, and retain your personal information when you use our website or visit our resort.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>1. Information We Collect</h3>
            <p>
              We collect information necessary to coordinate your reservations, personalize your stay, and comply with safety regulations. This includes:
            </p>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
              <li><strong>Contact Details:</strong> Your name, email address, telephone number, city, and country of origin.</li>
              <li><strong>Stay Details:</strong> Arrival and departure dates, guest numbers, room configurations, and dining requests.</li>
              <li><strong>Identity Verification:</strong> Passport, Aadhaar, or National ID details (strictly handled under secure masking protocols).</li>
              <li><strong>Billing Information:</strong> Credit card numbers, cardholder details, and transaction histories.</li>
            </ul>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>2. How We Secure Your Data</h3>
            <p>
              All personal details, especially sensitive identification details like Aadhaar, are encrypted locally using industrial AES-256 protocols. No raw identification numbers are ever exposed in clear text within our databases, and data is only transmitted over secure SSL/TLS channels.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>3. Data Retention & Sharing</h3>
            <p>
              We retain guest registration detail data only as long as legally mandated by local tourism and police lodging frameworks. We never trade, sell, or rent your personal information to third-party commercial marketing directories.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginTop: '1rem' }}>4. Your Rights</h3>
            <p>
              You have the right to request access to your stored guest file, ask for data corrections, or request deletion of data that is not legally required for safety or tax compliance.
            </p>

            <p style={{ marginTop: '1.5rem', borderTop: '1px solid var(--glass-border-light)', paddingTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              For any questions regarding data protection, please contact our Data Security Officer at privacy@aureliagrand.com.
            </p>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  );
}
