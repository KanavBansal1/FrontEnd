import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaTimes, FaInfo, FaExclamationTriangle } from 'react-icons/fa';

export default function Notification({ 
  message, 
  type = 'info', 
  isVisible, 
  onClose, 
  duration = 5000 
}) {
  const icons = {
    success: FaCheck,
    error: FaTimes,
    info: FaInfo,
    warning: FaExclamationTriangle
  };

  const colors = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
    warning: 'bg-yellow-500 text-white'
  };

  const Icon = icons[type];

  React.useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`fixed top-4 right-4 z-50 max-w-sm w-full bg-white rounded-xl shadow-strong border border-creme-accent/20 backdrop-blur-lg`}
        >
          <div className={`flex items-center p-4 rounded-xl ${colors[type]}`}>
            <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
            <p className="flex-1 text-sm font-medium">{message}</p>
            <button
              onClick={onClose}
              className="ml-3 p-1 rounded-full hover:bg-white/20 transition-colors"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
} 