/* C:\Users\ADMIN\Desktop\Hotel\src\components\TestimonialCarousel.jsx */
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../data/testimonials';
import GlassCard from './GlassCard';
import '../styles/TestimonialCarousel.css';

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleDotClick = (i) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const current = testimonialsData[index];

  // Framer motion variants for slide animations
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <GlassCard className="testimonial-carousel" hoverable={false}>
      {/* Prev Arrow */}
      <button 
        className="testimonial-ctrl-btn testimonial-ctrl-prev" 
        onClick={handlePrev}
        aria-label="Previous testimonial"
      >
        <ChevronLeft size={24} />
      </button>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
        >
          <img src={current.photo} alt={current.name} className="testimonial-avatar" />
          
          <div className="testimonial-stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={18} 
                fill={i < current.rating ? 'var(--accent-gold)' : 'none'} 
                stroke={i < current.rating ? 'var(--accent-gold)' : 'var(--text-muted)'} 
              />
            ))}
          </div>

          <blockquote className="testimonial-quote">
            {current.review}
          </blockquote>

          <div className="testimonial-meta">
            <span className="testimonial-name">{current.name}</span>
            <span className="testimonial-city">{current.city}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Next Arrow */}
      <button 
        className="testimonial-ctrl-btn testimonial-ctrl-next" 
        onClick={handleNext}
        aria-label="Next testimonial"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="testimonial-dots">
        {testimonialsData.map((_, i) => (
          <button
            key={i}
            className={`testimonial-dot ${i === index ? 'active' : ''}`}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </GlassCard>
  );
}
