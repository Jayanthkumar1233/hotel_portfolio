/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Offers.jsx */
import { Link } from 'react-router-dom';
import { Tag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import { offersData } from '../data/offers';
import '../styles/Offers.css';

export default function Offers() {
  return (
    <div>
      {/* Header Banner */}
      <section className="offers-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Exquisite Savings</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Special Exclusives</h1>
        </motion.div>
      </section>

      {/* Offers List */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="offers-grid">
          {offersData.map((offer, idx) => (
            <GlassCard key={offer.id} className="offer-detail-card" delay={idx * 0.05} hoverable={false}>
              {/* Discount Details Box */}
              <div className="offer-card-left">
                <Tag size={36} className="gold-text-gradient" />
                <span className="offer-discount-badge">{offer.discount}</span>
                <div className="offer-promo-code">CODE: {offer.code}</div>
                <span className="offer-validity">{offer.validity}</span>
              </div>

              {/* Offer Inclusions Box */}
              <div className="offer-card-right">
                <h3 className="offer-card-title">{offer.title}</h3>
                <p className="offer-card-desc">{offer.shortDescription}</p>

                <div>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Package Inclusions:</h4>
                  <ul className="offer-card-inclusions">
                    {offer.inclusions.map((inc, i) => (
                      <li key={i} className="offer-card-inclusion-item">
                        <Sparkles size={12} className="offer-card-inclusion-icon" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="offer-card-terms">
                  <strong>Terms & Conditions: </strong> {offer.terms}
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                  <Link to={`/booking?code=${offer.code}`} className="btn btn-primary">
                    Book Offer Now
                  </Link>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
