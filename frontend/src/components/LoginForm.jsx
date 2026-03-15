import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function LoginForm({ role, onSubmit }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ username, password });
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito'] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="w-full max-w-md"
      >
        <div
          className="bg-white rounded-xl p-8 md:p-10"
          style={{
            boxShadow:
              '12px 12px 32px rgba(0,0,0,0.08), -12px -12px 32px rgba(255,255,255,0.8), inset 4px 4px 8px rgba(0,0,0,0.05), inset -4px -4px 8px rgba(255,255,255,0.7)'
          }}
        >
          <div className="text-center mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-slate-900"
            >
              {role === 'farmer' ? 'Farmer Login' : 'Customer Login'}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-2 text-slate-700"
            >
              Access your {role} account to manage orders and listings
            </motion.p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label htmlFor="username" className="block text-sm font-semibold text-slate-900 mb-2">
                Username or Email
              </label>
              <div className="relative">
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#EFD6AC]/20 border-2 border-[#52734D]/30 focus:border-[#52734D] focus:outline-none transition-all duration-300 text-slate-900 placeholder-slate-500"
                  placeholder="yourname@harvestlink.com"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <Icon name="User" className="w-5 h-5 text-[#52734D]" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label htmlFor="password" className="block text-sm font-semibold text-slate-900 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#EFD6AC]/20 border-2 border-[#52734D]/30 focus:border-[#52734D] focus:outline-none transition-all duration-300 text-slate-900 placeholder-slate-500"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3"
                >
                  <Icon
                    name={showPassword ? 'EyeOff' : 'Eye'}
                    className="w-5 h-5 text-[#52734D] hover:text-[#6C584C] transition-colors"
                  />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-between"
            >
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded border-[#52734D]/30 text-[#52734D] focus:ring-[#52734D]" />
                <span className="ml-2 text-sm text-slate-700">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#52734D] hover:text-[#6C584C] transition-colors">
                Forgot password?
              </a>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#52734D] text-white font-semibold shadow-[4px_4px_0_0_#6C584C] hover:shadow-[6px_6px_0_0_#6C584C] active:scale-95 active:shadow-[2px_2px_0_0_#6C584C] transition-all duration-200 transform"
            >
              Sign In
            </motion.button>
          </form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-slate-600">
              New to HarvestLink?{' '}
              <a href="#" className="text-[#52734D] hover:text-[#6C584C] font-semibold transition-colors">
                Create account
              </a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-6 flex items-center justify-center space-x-4"
          >
            <div className="h-px bg-slate-200 flex-1" />
            <span className="text-xs text-slate-500">or</span>
            <div className="h-px bg-slate-200 flex-1" />
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            type="button"
            className="mt-6 w-full py-3 px-4 rounded-xl bg-white border-2 border-[#A3B18A] text-slate-900 font-semibold hover:bg-[#A3B18A]/10 active:scale-95 transition-all duration-200"
          >
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Leaf" className="w-5 h-5 text-[#52734D]" />
              <span>Continue with HarvestLink ID</span>
            </div>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}