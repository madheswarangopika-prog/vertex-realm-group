import React, { lazy, Suspense, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Jane Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  username: () => faker.internet?.userName?.() || 'customer_user',
  password: () => faker.internet?.password?.() || 'password123'
};

const Header = lazy(() => import('../components/Header'));
const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function CustomerLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/market');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito']">
      <Suspense fallback={<div className="h-20" />}>
        <Header />
      </Suspense>
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4 py-12"
      >
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="bg-white rounded-[48px] p-8 md:p-10 shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),inset_4px_4px_8px_0_rgba(255,255,255,0.8),inset_-4px_-4px_8px_0_rgba(0,0,0,0.05)]"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex justify-center mb-4"
              >
                <div className="w-20 h-20 bg-[#6C584C]/10 rounded-[48px] flex items-center justify-center shadow-[8px_8px_0_0_#6C584C/20]">
                  <Icon name="User" className="w-10 h-10 text-[#6C584C]" />
                </div>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl md:text-4xl font-bold text-[#6C584C]"
              >
                Customer Login
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-2 text-[#6C584C]/80"
              >
                Access fresh produce and support local farmers
              </motion.p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-[#C97D60]/10 border-2 border-[#C97D60] text-[#C97D60] px-4 py-3 rounded-xl text-sm font-medium"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label htmlFor="username" className="block text-sm font-semibold text-[#6C584C] mb-2">
                  Username or Email
                </label>
                <div className="relative">
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#EFD6AC]/20 border-2 border-[#6C584C]/30 focus:border-[#6C584C] focus:outline-none transition-all duration-300 text-[#0F172A] placeholder:text-[#6C584C]/50"
                    placeholder="yourname@email.com"
                  />
                  <Icon name="User" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6C584C]" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label htmlFor="password" className="block text-sm font-semibold text-[#6C584C] mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-4 rounded-xl bg-[#EFD6AC]/20 border-2 border-[#6C584C]/30 focus:border-[#6C584C] focus:outline-none transition-all duration-300 text-[#0F172A] placeholder:text-[#6C584C]/50"
                    placeholder="••••••••"
                  />
                  <Icon name="Lock" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6C584C]" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5 text-[#6C584C] hover:text-[#52734D] transition-colors" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex items-center justify-between"
              >
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#6C584C]/30 text-[#6C584C] focus:ring-[#6C584C]" />
                  <span className="ml-2 text-sm text-[#6C584C]">Remember me</span>
                </label>
                <a href="#" className="text-sm text-[#6C584C] hover:text-[#52734D] transition-colors">
                  Forgot password?
                </a>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-xl bg-[#6C584C] text-white font-semibold shadow-[8px_8px_0_0_#52734D] hover:shadow-[6px_6px_0_0_#52734D] active:shadow-[4px_4px_0_0_#52734D] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Icon name="LogIn" className="w-5 h-5" />
                    Sign In as Customer
                  </>
                )}
              </motion.button>
            </form>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-8 text-center"
            >
              <p className="text-sm text-[#6C584C]/80">
                New to HarvestLink?{' '}
                <a href="#" className="text-[#6C584C] hover:text-[#52734D] font-semibold transition-colors">
                  Create account
                </a>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-6 flex items-center justify-center space-x-4"
            >
              <div className="h-px bg-[#A3B18A] flex-1" />
              <span className="text-xs text-[#6C584C]/60">or</span>
              <div className="h-px bg-[#A3B18A] flex-1" />
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              type="button"
              className="mt-6 w-full py-4 px-6 rounded-xl bg-white border-2 border-[#A3B18A] text-[#6C584C] font-semibold hover:bg-[#A3B18A]/10 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Icon name="ShoppingBag" className="w-5 h-5" />
              <span>Continue as Guest</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      <Suspense fallback={<div className="h-40" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default CustomerLogin;