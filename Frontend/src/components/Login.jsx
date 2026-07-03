import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/ThemHook';
import { FaMoon, FaSun } from 'react-icons/fa';
import { GoogleLogin } from '@react-oauth/google';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, MessageCircle } from 'lucide-react';
import { BASE_URL } from '../config';

export default function Login() {
  const USER_API_END_POINT = `${BASE_URL}/user`;
  const [input, setInput] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '', google: '', both: '' });
  const [showAlert, setShowAlert] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
    setErrors({ ...errors, [name]: '', both: '' });
    setShowAlert(false); // Hide alert when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorToSet = { email: '', password: '', google: '', both: '' };

    if (!input.email) {
      errorToSet.email = 'Email is required!';
    }
    if (!input.password) {
      errorToSet.password = 'Password is required!';
    }
    if (!input.email && !input.password) {
      errorToSet.both = 'Please fill all required fields!';
    }

    setErrors(errorToSet);
    if (errorToSet.both || errorToSet.email || errorToSet.password) {
      setShowAlert(true);
      return;
    }

    try {
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      });
      const token = res.data.token;
      localStorage.setItem('token', token);
      setInput({ email: '', password: '' });
      const id = res.data.id;
      navigate(`/Home/${id}`, { replace: true });
    } catch (e) {
      if (e.response?.status === 404) {
        setErrors({ ...errors, both: 'User does not exist!', email: '', password: '' });
      } else if (e.response?.status === 400) {
        setErrors({ ...errors, both: 'Invalid credentials', email: '', password: '' });
      } else {
        setErrors({ ...errors, both: 'Internal server error', email: '', password: '' });
      }
      setShowAlert(true); 
    }
  };

  // Auto-dismiss alert after 2 seconds
  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => {
        setShowAlert(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showAlert]);

  const togglePassword = () => setShowPassword(!showPassword);

  const handleForgotPassword = () => {
    setShowForgotModal(true); 
  };

  const closeForgotModal = () => {
    setShowForgotModal(false);
  };

  // Google Login Handler
  const handleGoogleLogin = async (response) => {
    try {
      let googleToken = response.credential;
      console.log('Google token received:', googleToken); 
      const res = await axios.post(`${BASE_URL}/user/googellogin`, { token: googleToken });
      const token = res.data.token;
      localStorage.setItem('token', token);
      let id = res.data.id;
      navigate(`/Home/${id}`, { replace: true });
    } catch (error) {
      console.log("Google login error:", error.message);
      setErrors((prevErrors) => ({
        ...prevErrors,
        google: 'Google login failed. Please try again.',
        email: '',
        password: '',
        both: ''
      }));
      setShowAlert(true);
    }
  };

  const handelEmailChange = (e) => {
    setEmail(e.target.value);
  };

  // Forgot Password Modal Logic 
  const handleForgotPasswordSubmit = async (e) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setErrors({ email: 'Email is required!' });
      setShowAlert(true);
      return;
    } else if (!emailRegex.test(email)) {
      setErrors({ email: 'Enter a valid email address!' });
      setShowAlert(true);
      return;
    }

    localStorage.setItem('email', email);
    try {
      await axios.post(`${USER_API_END_POINT}/forgotpassword`, { email });
      setEmail('');
      navigate('/otp');
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors({ email: error.response.data.message });
        setShowAlert(true);
      } else {
        setErrors("Something went wrong. Please try again.");
      }
    } 
  };

  return (
    <div className={`min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6 md:px-8 font-sans transition-colors duration-500 ${
      isDarkMode ? 'bg-[#0B0F19] text-neutral-100' : 'bg-neutral-50 text-neutral-900'
    }`}>
      {/* Decorative Blur Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full blur-[140px] opacity-25 animate-pulse transition-colors duration-500 ${
          isDarkMode ? 'bg-indigo-600' : 'bg-indigo-150'
        }`} style={{ animationDuration: '9s' }} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20 animate-pulse transition-colors duration-500 ${
          isDarkMode ? 'bg-cyan-500' : 'bg-cyan-150'
        }`} style={{ animationDuration: '11s' }} />
      </div>

      {/* Floating Back to Home button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
        className={`absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border z-10 transition-colors ${
          isDarkMode 
            ? 'border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 text-neutral-400 hover:text-white' 
            : 'border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900'
        }`}
      >
        <ArrowLeft size={16} />
        <span>Back</span>
      </motion.button>

      {/* Login Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`w-full max-w-md relative z-10 border shadow-2xl backdrop-blur-xl rounded-3xl p-8 sm:p-10 flex flex-col items-center transition-colors duration-500 ${
          isDarkMode 
            ? 'bg-neutral-900/60 border-neutral-800/80' 
            : 'bg-white/80 border-neutral-200/80'
        }`}
      >
        {/* Header / Logo */}
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
            <MessageCircle size={24} />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight font-sans">Welcome Back</h2>
          <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Sign in to continue to WebChat
          </p>
        </div>

        {/* Form */}
        <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
          {/* Email field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className={`text-sm font-bold ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                className={`w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                  isDarkMode
                    ? 'bg-neutral-950/40 border-neutral-800 text-white placeholder-neutral-500'
                    : 'bg-neutral-100/60 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                }`}
                value={input.email}
                onChange={handleInput}
              />
            </div>
          </div>

          {/* Password field */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className={`text-sm font-bold ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                Password
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs font-semibold text-indigo-500 hover:text-indigo-400 hover:underline transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter password"
                className={`w-full pl-11 pr-12 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                  isDarkMode
                    ? 'bg-neutral-950/40 border-neutral-800 text-white placeholder-neutral-500'
                    : 'bg-neutral-100/60 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                }`}
                value={input.password}
                onChange={handleInput}
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit and OAuth buttons */}
          <div className="flex flex-col items-center w-full gap-y-4 mt-4">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 transition-all"
            >
              Sign In
            </motion.button>

            <div className="flex items-center w-full gap-3 text-xs text-neutral-400">
              <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
              <span>OR CONTINUE WITH</span>
              <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
            </div>

            <div className="w-full flex justify-center border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden hover:opacity-90 transition-opacity">
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={() =>
                  setErrors({ google: 'Google login failed. Please try again.' })
                }
              />
            </div>
          </div>
        </form>

        <p className={`mt-8 text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-indigo-500 font-bold hover:underline hover:text-indigo-400 transition-colors"
          >
            Sign Up
          </Link>
        </p>
      </motion.div>

      {/* Error Alert */}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className={`fixed top-6 left-1/2 max-w-sm w-full p-4 rounded-xl shadow-2xl border border-red-500/40 ${
              isDarkMode ? 'bg-neutral-900/90 text-white' : 'bg-white/90 text-neutral-950'
            } backdrop-blur-md z-50`}
            role="alert"
          >
            <div className="flex flex-col gap-1 text-sm font-semibold">
              {errors.both && <p className="text-red-400">{errors.both}</p>}
              {errors.email && <p className="text-red-400">{errors.email}</p>}
              {errors.password && <p className="text-red-400">{errors.password}</p>}
              {errors.google && <p className="text-red-400">{errors.google}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 sm:p-8 ${
              isDarkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-900'
            }`}
          >
            <h3 className="font-extrabold text-xl tracking-tight">Reset Password</h3>
            <p className={`py-3 text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
              Enter your email address to receive a secure OTP code.
            </p>
            <div className="relative my-4">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={handelEmailChange}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                  isDarkMode
                    ? 'bg-neutral-950/40 border-neutral-800 text-white placeholder-neutral-500'
                    : 'bg-neutral-100/60 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                }`}
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeForgotModal}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleForgotPasswordSubmit} 
                className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
              >
                Send OTP
              </button>
            </div>
          </motion.div>
        </div>
      )}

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
