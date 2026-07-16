/* C:\Users\ADMIN\Desktop\Hotel\src\components\Toast.jsx */
import { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Toast.css';

export default function Toast({ message, type = 'success', onClose, duration = 4000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="toast-icon-wrapper toast-icon-success" size={20} />;
      case 'error':
        return <AlertCircle className="toast-icon-wrapper toast-icon-error" size={20} />;
      case 'info':
      default:
        return <Info className="toast-icon-wrapper toast-icon-info" size={20} />;
    }
  };

  return (
    <AnimatePresence>
      {message && (
        <div className="toast-container">
          <motion.div
            className={`toast toast-${type}`}
            initial={{ opacity: 0, x: 50, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {getIcon()}
            <div className="toast-message">{message}</div>
            <button className="toast-close" onClick={onClose} aria-label="Close alert">
              <X size={16} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
