/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Amenities.jsx */
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { amenitiesData } from '../data/amenities';
import '../styles/Amenities.css';

export default function Amenities() {
  // Categorized groups
  const groups = [
    { key: "wellness", name: "Health & Rejuvenation" },
    { key: "leisure", name: "Leisure & Play" },
    { key: "service", name: "Bespoke Guest Services" },
    { key: "business", name: "Executive & Business" }
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className="amenities-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">World Class Facilities</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Resort Amenities</h1>
        </motion.div>
      </section>

      {/* Categorized breakdown of amenities */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        {groups.map((group) => {
          const items = amenitiesData.filter(item => item.category === group.key);
          if (items.length === 0) return null;

          return (
            <div key={group.key} className="amenity-category-section">
              <div className="amenity-category-header">
                <Icons.Sparkles className="gold-text-gradient" size={24} />
                <h2 className="amenity-category-title">{group.name}</h2>
              </div>

              <div className="grid-2">
                {items.map((item, idx) => {
                  // Dynamically resolve Icon component from string name
                  const IconComponent = Icons[item.iconName] || Icons.HelpCircle;

                  return (
                    <GlassCard 
                      key={item.id} 
                      className="amenity-detail-card" 
                      delay={idx * 0.05}
                      style={{ padding: 0 }}
                    >
                      <div className="amenity-detail-img-wrapper">
                        <img src={item.image} alt={item.title} className="amenity-detail-img" />
                      </div>
                      
                      <div className="amenity-detail-content">
                        <div className="amenity-detail-title-row">
                          <IconComponent className="amenity-detail-icon" size={26} strokeWidth={1.5} />
                          <h3 className="amenity-detail-title">{item.title}</h3>
                        </div>
                        <p className="amenity-detail-desc">{item.description}</p>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
