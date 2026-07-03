import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/ThemHook.jsx';
import { FaMoon, FaSun, FaComments, FaRocket, FaShieldAlt } from 'react-icons/fa';
import { MessageCircle, ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import chatPerson from '../images/chatPerson3.png';

export default function Landing() {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  // Subtle scroll-based motion
  const { scrollY } = useScroll();
  const scale = useSpring(useTransform(scrollY, [0, 500], [1, 1.02]), { stiffness: 120, damping: 30 });
  const y = useSpring(useTransform(scrollY, [0, 500], [0, 20]), { stiffness: 120, damping: 30 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      scale.set(1);
      y.set(0);
    }
  }, [scale, y]);

  const clickLogin = () => navigate('/Login');
  const clickRegister = () => navigate('/Register');

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 font-sans ${
      isDarkMode ? 'bg-[#0B0F19] text-neutral-100' : 'bg-neutral-50 text-neutral-900'
    }`}>
      {/* Dynamic Background Glow Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-30 animate-pulse transition-colors duration-500 ${
          isDarkMode ? 'bg-indigo-600' : 'bg-indigo-200'
        }`} style={{ animationDuration: '8s' }} />
        <div className={`absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[140px] opacity-20 animate-pulse transition-colors duration-500 ${
          isDarkMode ? 'bg-cyan-500' : 'bg-cyan-200'
        }`} style={{ animationDuration: '12s' }} />
        <div className={`absolute top-[40%] left-[50%] w-[35%] h-[35%] rounded-full blur-[100px] opacity-15 animate-pulse transition-colors duration-500 ${
          isDarkMode ? 'bg-purple-600' : 'bg-purple-200'
        }`} style={{ animationDuration: '10s' }} />
      </div>

      {/* Sticky Navbar */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 flex items-center justify-between px-8 py-4 ${
          isDarkMode 
            ? 'bg-[#0B0F19]/75 border-b border-neutral-800/80' 
            : 'bg-neutral-50/75 border-b border-neutral-200/60'
        } backdrop-blur-xl`}
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
              isDarkMode ? 'bg-gradient-to-tr from-indigo-500 to-cyan-400 text-neutral-950' : 'bg-indigo-600 text-white'
            }`}
          >
            <MessageCircle size={22} />
          </motion.div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Web<span className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">Chat</span>
          </h1>
        </div>
        
        <nav className="flex items-center gap-4">
          <button
            onClick={clickLogin}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              isDarkMode 
                ? 'text-neutral-300 hover:text-white hover:bg-white/5' 
                : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-200/50'
            }`}
          >
            Login
          </button>
          <button
            onClick={clickRegister}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-300 hover:scale-[1.02]"
          >
            Sign Up
          </button>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-28 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                isDarkMode ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
              }`}
            >
              <Sparkles size={12} className="animate-spin" style={{ animationDuration: '3s' }} />
              <span>Next-Gen MERN Chat App</span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.15] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Connect <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">Smarter</span>,<br />
              Chat <span className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">Faster</span>
            </motion.h1>

            <motion.p 
              className={`text-lg md:text-xl leading-relaxed ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Experience seamless, secure, and lightning-fast real-time messaging with our modern chat application. Styled with precision, built for speed.
            </motion.p>

            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button 
                onClick={clickRegister} 
                className="group flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white px-7 py-4 rounded-xl font-semibold shadow-xl shadow-indigo-600/25 transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Get Started Free</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={clickLogin} 
                className={`px-7 py-4 rounded-xl font-semibold border transition-all duration-300 ${
                  isDarkMode 
                    ? 'border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 text-neutral-300 hover:text-white' 
                    : 'border-neutral-300 bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900'
                }`}
              >
                Live Demo
              </button>
            </motion.div>
          </div>

          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Glowing background behind image */}
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-20 blur-xl z-0" />
            <motion.div 
              className={`relative z-10 rounded-2xl p-4 border ${
                isDarkMode ? 'bg-neutral-900/60 border-neutral-800/80' : 'bg-white border-neutral-200/80'
              } shadow-2xl backdrop-blur-md`}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            >
              <img
                src={chatPerson}
                alt="WebChat interface preview"
                className="rounded-xl w-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Features Section */}
      <section className={`py-28 relative z-10 border-t ${
        isDarkMode ? 'bg-[#0B0F19]/40 border-neutral-900' : 'bg-neutral-100/50 border-neutral-200/50'
      }`}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Designed for Modern Messaging
            </h3>
            <p className={isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}>
              Enjoy complete security, real-time connectivity, and a gorgeous glassmorphic interface that responds beautifully.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={`p-8 rounded-2xl border transition-all duration-300 flex flex-col text-left ${
                  isDarkMode 
                    ? 'bg-neutral-900/40 border-neutral-800/60 hover:border-indigo-500/40' 
                    : 'bg-white border-neutral-200/60 hover:border-indigo-500/40 shadow-sm'
                } hover:shadow-xl hover:shadow-indigo-500/5`}
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-md ${
                  isDarkMode ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold mb-3 tracking-tight">{feature.title}</h4>
                <p className={`leading-relaxed ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-16 relative z-10 border-t ${
        isDarkMode ? 'bg-[#090D16] border-neutral-900' : 'bg-neutral-100 border-neutral-200'
      }`}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
            <div className="space-y-4 col-span-2 md:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                  <MessageCircle size={16} />
                </div>
                <span className="text-lg font-bold tracking-tight">WebChat</span>
              </div>
              <p className={isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}>
                Revolutionizing digital communication with robust security and breathtaking design.
              </p>
            </div>
            <div className="space-y-4">
              <h5 className="font-semibold text-neutral-900 dark:text-neutral-100">Product</h5>
              <ul className="space-y-2.5">
                <li><button onClick={clickLogin} className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Features</button></li>
                <li><button onClick={clickRegister} className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Pricing</button></li>
                <li><button onClick={clickLogin} className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Documentation</button></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-semibold text-neutral-900 dark:text-neutral-100">Company</h5>
              <ul className="space-y-2.5">
                <li><button className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">About Us</button></li>
                <li><button className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Blog</button></li>
                <li><button className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Careers</button></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-semibold text-neutral-900 dark:text-neutral-100">Legal</h5>
              <ul className="space-y-2.5">
                <li><button className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Privacy Policy</button></li>
                <li><button className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Terms of Service</button></li>
                <li><button className="text-neutral-500 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400 transition-colors">Security</button></li>
              </ul>
            </div>
          </div>
          
          <div className={`mt-16 pt-8 border-t ${
            isDarkMode ? 'border-neutral-900/60' : 'border-neutral-200'
          } text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs ${
            isDarkMode ? 'text-neutral-500' : 'text-neutral-500'
          }`}>
            <p>© {new Date().getFullYear()} WebChat. All rights reserved.</p>
            <p>Made with ❤️ by mayur777-ui</p>
          </div>
        </div>
      </footer>

      {/* Floating Theme Toggle */}
      <motion.button
        onClick={toggleTheme}
        className={`fixed bottom-8 right-8 p-3.5 rounded-2xl shadow-xl z-50 border ${
          isDarkMode 
            ? 'bg-neutral-900/80 border-neutral-800 text-yellow-400 hover:bg-neutral-800' 
            : 'bg-white border-neutral-200 text-indigo-600 hover:bg-neutral-100'
        } backdrop-blur-md transition-all duration-300`}
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      >
        {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
      </motion.button>
    </div>
  );
}

const features = [
  {
    icon: <MessageCircle size={22} />,
    title: 'Real-time Messaging',
    description: 'Instant messages delivered seamlessly using Socket.IO connection. Zero lag, high reliability.',
  },
  {
    icon: <Zap size={22} />,
    title: 'Lightning Fast',
    description: 'Optimized frontend bundling with Vite and responsive layout ensuring ultra-fast load speeds.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Secure Authentication',
    description: 'Secure account authorization using JWT tokenization, cryptographically hashed passwords, and Google OAuth.',
  },
];;