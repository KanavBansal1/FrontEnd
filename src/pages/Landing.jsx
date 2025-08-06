import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaMoon, FaSun, FaHeart, FaUsers, FaShieldAlt, FaRocket } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const chatOptions = [
  {
    id: 'bff',
    title: 'BFF Chat',
    emoji: '👯',
    description: 'Secret conversations with your bestie!',
    gradient: 'from-creme-accent to-creme-rose',
    features: ['End-to-end encrypted', 'Real-time messaging', 'Emoji support'],
    color: 'from-pink-300 to-creme-accent',
  },
  {
    id: 'bf',
    title: 'Boyfriend',
    emoji: '❤️',
    description: 'Sweet nothings for your special someone',
    gradient: 'from-creme-accent to-creme-brown',
    features: ['Private conversations', 'Heart reactions', 'Voice messages'],
    color: 'from-rose-300 to-creme-accent',
  },
  {
    id: 'gf',
    title: 'Girlfriend',
    emoji: '💕',
    description: 'Romantic chats with your love',
    gradient: 'from-creme-rose to-creme-accent',
    features: ['Romantic themes', 'Love stickers', 'Date planning'],
    color: 'from-creme-rose to-creme-accent',
  },
  {
    id: 'other',
    title: 'Others',
    emoji: '💬',
    description: 'Chat with friends, family, or anyone!',
    gradient: 'from-creme-brown to-creme-accent',
    features: ['Group chats', 'File sharing', 'Voice calls'],
    color: 'from-creme-brown to-creme-accent',
  },
];

// Particle component for background effects
function ParticleBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-creme-accent/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

function AnimatedChatBubbles() {
  return (
    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:block">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
        className="bg-white/90 backdrop-blur-lg text-creme-brown px-6 py-3 rounded-2xl shadow-strong mb-4 ml-8 border border-creme-accent/30"
      >
        Absolutely! Let's start 🚀
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8, type: 'spring' }}
        className="bg-gradient-to-r from-creme-accent to-creme-brown text-white px-6 py-3 rounded-2xl shadow-strong ml-24 backdrop-blur-lg border border-creme-accent/30"
      >
        Pick a chat type below!
      </motion.div>
    </div>
  );
}

// Feature highlights component
function FeatureHighlights() {
  const features = [
    { icon: FaShieldAlt, title: 'Secure', description: 'End-to-end encryption' },
    { icon: FaUsers, title: 'Private', description: 'Your conversations stay private' },
    { icon: FaRocket, title: 'Fast', description: 'Real-time messaging' },
    { icon: FaHeart, title: 'Beautiful', description: 'Elegant design' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          className="text-center p-4 rounded-xl bg-white/60 backdrop-blur-md border border-creme-accent/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
        >
          <feature.icon className="w-8 h-8 text-creme-accent mx-auto mb-2" />
          <h3 className="font-semibold text-creme-brown text-sm">{feature.title}</h3>
          <p className="text-xs text-creme-brown/60">{feature.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOptionSelect = (type) => {
    setSelectedOption(type);
    setTimeout(() => {
      navigate(`/login?type=${type}`);
    }, 300);
  };

  const handleDirectLogin = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen w-full bg-creme transition-colors duration-500 relative overflow-x-hidden flex flex-col">
      {/* Enhanced Background Effects */}
      <ParticleBackground />
      
      {/* Animated SVG Blobs with enhanced effects */}
      <motion.svg 
        className="absolute -top-32 -left-32 w-[500px] h-[500px] opacity-30 z-0" 
        viewBox="0 0 600 600" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <g filter="url(#blur1)">
          <ellipse cx="300" cy="300" rx="300" ry="300" fill="#E2B07A" />
        </g>
        <defs>
          <filter id="blur1" x="-100" y="-100" width="800" height="800" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="60" />
          </filter>
        </defs>
      </motion.svg>
      
      <motion.svg 
        className="absolute bottom-0 right-0 w-[350px] h-[350px] opacity-20 z-0" 
        viewBox="0 0 400 400" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <g filter="url(#blur2)">
          <ellipse cx="200" cy="200" rx="200" ry="200" fill="#E9B7A7" />
        </g>
        <defs>
          <filter id="blur2" x="-100" y="-100" width="600" height="600" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="60" />
          </filter>
        </defs>
      </motion.svg>

      {/* Enhanced Top Bar */}
      <nav className="w-full flex justify-between items-center px-6 py-4 absolute top-0 left-0 z-20">
        <motion.div
          className="text-3xl font-extrabold gradient-text drop-shadow-lg font-display tracking-tight"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          ChatApp
        </motion.div>
        <motion.button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-3 rounded-full shadow-strong border-2 border-creme-accent/30 transition-all duration-300 ${
            darkMode ? 'bg-yellow-400 hover:bg-yellow-300' : 'bg-creme-brown hover:bg-creme-accent'
          } hover:shadow-glow-strong hover:scale-110`}
          aria-label="Toggle dark mode"
          whileTap={{ scale: 0.85, rotate: 20 }}
          whileHover={{ scale: 1.15, boxShadow: '0 0 16px 4px #e2b07a' }}
        >
          {darkMode ? (
            <FaSun className="w-6 h-6 text-yellow-300 drop-shadow" />
          ) : (
            <FaMoon className="w-6 h-6 text-white drop-shadow" />
          )}
        </motion.button>
      </nav>

      {/* Enhanced Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto pt-36 md:pt-48 pb-12 px-4 md:px-8 relative z-10 w-full">
        {/* Left: Branding and CTA */}
        <motion.div
          className="w-full md:w-1/2 flex flex-col items-start gap-8"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold gradient-text drop-shadow-2xl font-display tracking-tight mb-4 text-balance"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, type: 'spring' }}
          >
            Connect. Chat. Cherish.
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-creme-brown/80 max-w-lg mb-6 text-balance"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            Private, secure, and fun conversations with the people who matter most.
          </motion.p>
          
          {/* Feature Highlights */}
          <FeatureHighlights />
          
          <motion.button
            onClick={handleDirectLogin}
            className="btn-primary text-xl font-bold flex items-center group"
            whileHover={{ scale: 1.08, boxShadow: '0 8px 32px rgba(226,176,122,0.2)' }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            Start Chatting Now
            <FaArrowRight className="ml-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
        
        {/* Right: Enhanced Animated Chat Bubbles */}
        <div className="w-full md:w-1/2 flex justify-center items-center relative min-h-[220px]">
          <motion.div
            className="rounded-3xl shadow-strong bg-white/90 backdrop-blur-lg border border-creme-accent/30 p-8 w-full max-w-xs relative z-10"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7, type: 'spring' }}
          >
            <AnimatedChatBubbles />
          </motion.div>
        </div>
      </section>

      {/* Enhanced Chat Options Section */}
      <section className="w-full max-w-6xl mx-auto px-2 md:px-8 pb-20">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-creme-brown mb-10 text-center tracking-tight font-display"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Choose your chat type
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chatOptions.map((option, idx) => (
            <motion.div
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              className={`card card-hover cursor-pointer group relative overflow-hidden bg-gradient-to-br ${option.gradient} text-creme-brown border border-creme-accent/30 backdrop-blur-lg bg-opacity-80`}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 12px 40px 0 rgba(226,176,122,0.18)', 
                borderColor: '#E2B07A' 
              }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + idx * 0.15, duration: 0.7, type: 'spring' }}
              tabIndex={0}
              aria-label={option.title}
            >
              {/* Enhanced Glass shine effect */}
              <motion.div
                className="absolute left-0 top-0 w-full h-full pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.18 }}
                transition={{ duration: 0.5 }}
                style={{ background: 'linear-gradient(120deg,rgba(255,255,255,0.25) 0%,rgba(255,255,255,0.05) 100%)' }}
              />
              
              {/* Enhanced Emoji with bounce on hover */}
              <motion.div
                className="text-6xl mb-6 drop-shadow-lg"
                whileHover={{ y: -12, scale: 1.22, rotate: [0, 10, -10, 0] }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                {option.emoji}
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-3 font-display tracking-tight drop-shadow">
                {option.title}
              </h3>
              
              <p className="text-creme-brown/80 mb-4 text-base">
                {option.description}
              </p>
              
              {/* Feature list */}
              <ul className="mb-4 space-y-1">
                {option.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    className="text-sm text-creme-brown/70 flex items-center"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <span className="w-1.5 h-1.5 bg-creme-accent rounded-full mr-2"></span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
              
              <div className="mt-4 text-base font-semibold opacity-90 flex items-center group-hover:text-creme-accent transition-colors">
                Start chatting <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
              </div>
              
              {/* Enhanced Glow border on hover */}
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.5 }}
                transition={{ duration: 0.4 }}
                style={{ boxShadow: '0 0 40px 12px rgba(226,176,122,0.18)' }}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="w-full text-center py-8 text-creme-brown/60 text-base bg-transparent z-20 relative border-t border-creme-accent/20 mt-auto">
        <motion.div
          className="flex flex-col md:flex-row justify-center items-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
        >
          <span>{new Date().getFullYear()} ChatApp</span>
          <span className="hidden md:inline">•</span>
          <span>Connect with your loved ones</span>
        </motion.div>
        <motion.div
          className="mt-2 text-xs opacity-60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
        >
          End-to-end encrypted • Secure • Private
        </motion.div>
      </footer>
    </div>
  );
}
