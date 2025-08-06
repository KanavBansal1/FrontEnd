import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaUser, FaKey, FaEye, FaEyeSlash, FaCheck, FaTimes } from 'react-icons/fa';

const chatTypes = {
  bff: {
    title: 'BFF Chat',
    emoji: '👯',
    gradient: 'from-pink-300 to-creme-accent',
    description: 'Best friends forever! Share secrets and memories.',
  },
  bf: {
    title: 'With Boyfriend',
    emoji: '❤️',
    gradient: 'from-rose-300 to-creme-accent',
    description: 'Sweet conversations with your special someone.',
  },
  gf: {
    title: 'With Girlfriend',
    emoji: '💕',
    gradient: 'from-creme-rose to-creme-accent',
    description: 'Romantic chats with your love.',
  },
  other: {
    title: 'Others',
    emoji: '💬',
    gradient: 'from-creme-brown to-creme-accent',
    description: 'Chat with friends, family, or anyone!',
  },
};

// Form validation component
function ValidationMessage({ isValid, message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`flex items-center text-xs mt-1 ${
            isValid ? 'text-green-600' : 'text-red-500'
          }`}
        >
          {isValid ? (
            <FaCheck className="w-3 h-3 mr-1" />
          ) : (
            <FaTimes className="w-3 h-3 mr-1" />
          )}
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Login() {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const [chatType, setChatType] = useState('other');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const type = searchParams.get('type') || 'other';
    setChatType(chatTypes[type] ? type : 'other');
  }, [searchParams]);

  const currentChat = chatTypes[chatType];

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!username.trim()) {
      newErrors.username = 'Username is required';
    } else if (username.trim().length < 2) {
      newErrors.username = 'Username must be at least 2 characters';
    } else if (username.trim().length > 20) {
      newErrors.username = 'Username must be less than 20 characters';
    }

    if (!room.trim()) {
      newErrors.room = 'Room code is required';
    } else if (room.trim().length < 3) {
      newErrors.room = 'Room code must be at least 3 characters';
    } else if (room.trim().length > 15) {
      newErrors.room = 'Room code must be less than 15 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    localStorage.setItem('user', JSON.stringify({ username: username.trim(), room: room.trim(), chatType }));
    navigate('/chat');
  };

  const handleInputChange = (field, value) => {
    if (field === 'username') {
      setUsername(value);
    } else if (field === 'room') {
      setRoom(value);
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-creme transition-colors duration-500 px-2 relative overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-creme-accent/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <motion.div
        className="w-full max-w-4xl bg-white/80 dark:bg-creme-dark/90 rounded-3xl shadow-strong flex flex-col md:flex-row overflow-hidden backdrop-blur-lg border border-creme-accent/30"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, type: 'spring' }}
      >
        {/* Left: Enhanced Chat type info */}
        <div className={`md:w-1/2 flex flex-col items-center justify-center p-8 bg-gradient-to-br ${currentChat.gradient} text-creme-brown relative overflow-hidden`}> 
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
                              radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
            }} />
          </div>

          <motion.div
            className="text-8xl mb-6 drop-shadow-lg relative z-10"
            initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
            whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
          >
            {currentChat.emoji}
          </motion.div>
          
          <motion.h2
            className="text-4xl font-bold font-display tracking-tight mb-3 drop-shadow text-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {currentChat.title}
          </motion.h2>
          
          <motion.p
            className="text-lg text-creme-brown/80 mb-6 text-center max-w-sm"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {currentChat.description}
          </motion.p>

          {/* Feature highlights */}
          <motion.div
            className="space-y-2 text-sm text-creme-brown/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex items-center">
              <FaCheck className="w-4 h-4 mr-2 text-green-500" />
              <span>End-to-end encrypted</span>
            </div>
            <div className="flex items-center">
              <FaCheck className="w-4 h-4 mr-2 text-green-500" />
              <span>Real-time messaging</span>
            </div>
            <div className="flex items-center">
              <FaCheck className="w-4 h-4 mr-2 text-green-500" />
              <span>Private conversations</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Enhanced Login form */}
        <div className="md:w-1/2 flex flex-col justify-center p-8 relative">
          <motion.header
            className="mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-4xl font-extrabold font-display gradient-text mb-2 drop-shadow">
              ChatApp
            </h1>
            <p className="text-creme-brown/70">Welcome back! Please sign in to continue</p>
          </motion.header>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="space-y-2">
              <label className="block font-medium text-creme-brown flex items-center" htmlFor="username">
                <FaUser className="w-4 h-4 mr-2" />
                Your Name
              </label>
              <div className="relative">
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className={`input-primary pr-10 ${errors.username ? 'border-red-400 focus:ring-red-400' : ''}`}
                  placeholder="Enter your name"
                  disabled={isSubmitting}
                />
                {username && !errors.username && (
                  <motion.div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <FaCheck className="w-4 h-4" />
                  </motion.div>
                )}
              </div>
              <ValidationMessage 
                isValid={!errors.username && username.length > 0} 
                message={errors.username} 
              />
            </div>

            <div className="space-y-2">
              <label className="block font-medium text-creme-brown flex items-center" htmlFor="room">
                <FaKey className="w-4 h-4 mr-2" />
                Room Code
              </label>
              <div className="relative">
                <input
                  id="room"
                  type="text"
                  value={room}
                  onChange={(e) => handleInputChange('room', e.target.value)}
                  className={`input-primary pr-10 ${errors.room ? 'border-red-400 focus:ring-red-400' : ''}`}
                  placeholder="Enter room code"
                  disabled={isSubmitting}
                />
                {room && !errors.room && (
                  <motion.div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <FaCheck className="w-4 h-4" />
                  </motion.div>
                )}
              </div>
              <ValidationMessage 
                isValid={!errors.room && room.length > 0} 
                message={errors.room} 
              />
              <p className="text-sm text-creme-brown/50">
                Share this code with the person you want to chat with
              </p>
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting || Object.keys(errors).length > 0}
              className={`w-full btn-primary font-bold py-4 rounded-xl flex items-center justify-center transition-all duration-300 ${
                isSubmitting || Object.keys(errors).length > 0
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:shadow-glow-strong'
              }`}
              whileHover={!isSubmitting && Object.keys(errors).length === 0 ? { scale: 1.02 } : {}}
              whileTap={!isSubmitting && Object.keys(errors).length === 0 ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <>
                  <div className="spinner w-5 h-5 mr-2"></div>
                  Joining...
                </>
              ) : (
                <>
                  Join Chat Room
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </>
              )}
            </motion.button>
          </motion.form>

          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <button 
              onClick={() => navigate('/')}
              className="btn-ghost flex items-center mx-auto text-sm group"
            >
              <FaArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to home
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
