/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Gallery.jsx */
import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '../data/gallery';
import '../styles/Gallery.css';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null); // holds index of gallery item in filtered list

  // Lock body scroll when fullscreen lightbox is open
  useEffect(() => {
    if (lightboxIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIdx]);

  // Unique categories list
  const categories = ['all', ...new Set(galleryData.map(item => item.category))];

  // Filtered items list
  const filteredItems = filter === 'all' 
    ? galleryData 
    : galleryData.filter(item => item.category === filter);

  const openLightbox = (idx) => {
    setLightboxIdx(idx);
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
  };

  const handleNext = () => {
    setLightboxIdx((prevIdx) => (prevIdx + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setLightboxIdx((prevIdx) => (prevIdx - 1 + filteredItems.length) % filteredItems.length);
  };

  const currentItem = lightboxIdx !== null ? filteredItems[lightboxIdx] : null;

  return (
    <div>
      {/* Header Banner */}
      <section className="gallery-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Visual Journey</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">The Aurelia Gallery</h1>
        </motion.div>
      </section>

      {/* Filter Tabs & Grid */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <div className="gallery-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => {
                setFilter(cat);
                closeLightbox();
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          className="gallery-grid"
          layout
          transition={{ duration: 0.4 }}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="gallery-card"
                onClick={() => openLightbox(idx)}
              >
                <img src={item.image} alt={item.title} className="gallery-card-img" />
                <div className="gallery-card-overlay">
                  <h3 className="gallery-card-title">{item.title}</h3>
                  <span className="gallery-card-cat">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <motion.div 
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="lightbox-content-wrapper">
              {/* Close button */}
              <button className="lightbox-close-btn" onClick={closeLightbox} aria-label="Close image">
                <X size={36} />
              </button>

              {/* Prev Button */}
              <button className="lightbox-btn lightbox-btn-prev" onClick={handlePrev} aria-label="Previous image">
                <ChevronLeft size={28} />
              </button>

              {/* Main Image Slider */}
              <div className="lightbox-img-wrapper">
                <motion.img
                  key={currentItem.id}
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="lightbox-img"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Next Button */}
              <button className="lightbox-btn lightbox-btn-next" onClick={handleNext} aria-label="Next image">
                <ChevronRight size={28} />
              </button>

              {/* Text Card */}
              <div className="lightbox-caption-card">
                <h3 className="lightbox-title">{currentItem.title}</h3>
                <p className="lightbox-desc">{currentItem.caption}</p>
              </div>

              {/* Mobile controls row */}
              <div className="lightbox-controls" style={{ display: 'none' }}>
                <button className="lightbox-btn" onClick={handlePrev} aria-label="Previous"><ChevronLeft size={20} /></button>
                <button className="lightbox-btn" onClick={handleNext} aria-label="Next"><ChevronRight size={20} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
