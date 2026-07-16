/* C:\Users\ADMIN\Desktop\Hotel\src\components\GlassCard.jsx */
import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', delay = 0, hoverable = true, ...props }) {
  const baseClass = `glass-panel ${hoverable ? 'glass-panel-hover' : ''} ${className}`;
  
  return (
    <motion.div
      className={baseClass}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.65, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
