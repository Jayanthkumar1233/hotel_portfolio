/* C:\Users\ADMIN\Desktop\Hotel\src\pages/FAQ.jsx */
import { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import { faqsData } from '../data/faqs';
import '../styles/FAQ.css';

export default function FAQ() {
  const [activeFaqId, setActiveFaqId] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'booking', 'cancellation', 'check-in', 'identification', 'policies', 'dining', 'service'];

  const filteredFaqs = filter === 'all' 
    ? faqsData 
    : faqsData.filter(faq => faq.category === filter);

  const toggleFaq = (id) => {
    setActiveFaqId(prev => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="faq-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Common Enquiries</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Frequently Asked Questions</h1>
        </motion.div>
      </section>

      {/* Categories & Accordions */}
      <section className="section container" style={{ paddingTop: '20px', minHeight: '60vh' }}>
        <div className="gallery-filter-bar" style={{ marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => {
                setFilter(cat);
                setActiveFaqId(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <GlassCard className="faq-container" hoverable={false} style={{ padding: '2.5rem' }}>
          {filteredFaqs.map((faq) => {
            const isActive = activeFaqId === faq.id;

            return (
              <div key={faq.id} className="faq-item">
                <button 
                  className={`faq-question-btn ${isActive ? 'active' : ''}`}
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  {isActive ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className="faq-answer-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p style={{ padding: '0.5rem 0 1rem 0' }}>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center" style={{ padding: '2rem 0' }}>
              <p>No questions found in this category.</p>
            </div>
          )}
        </GlassCard>
      </section>
    </div>
  );
}
