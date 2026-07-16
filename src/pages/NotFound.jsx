/* C:\Users\ADMIN\Desktop\Hotel\src\pages/NotFound.jsx */
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

export default function NotFound() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', paddingTop: '120px', paddingBottom: '50px' }}>
      <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard style={{ padding: '3.5rem 2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }} hoverable={false}>
            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(212,175,55,0.1)', border: '1px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--accent-gold)' }} className="flex-center">
              <ShieldAlert size={36} strokeWidth={1.5} />
            </div>

            <span className="section-subtitle" style={{ color: 'var(--accent-gold)' }}>Error 404</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem' }}>Sanctuary Lost</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              The luxury address you are seeking seems to have relocated or is temporarily offline. Let us guide you back to our main lobby.
            </p>

            <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Return to Lobby
            </Link>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
