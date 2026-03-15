import React, { lazy, Suspense } from 'react';
import Header from '../components/Header';
import LoginForm from '../components/LoginForm';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function FarmerLogin() {
  const handleLogin = (credentials) => {
    console.log('Farmer login:', credentials);
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito']">
      <Header />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 py-12"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="text-center mb-12"
          >
            <div className="mb-6">
              <Icon name="Tractor" className="w-16 h-16 mx-auto text-[#52734D]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Welcome Back, Farmer
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Access your dashboard to manage products and track orders
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
          >
            <LoginForm role="farmer" onSubmit={handleLogin} />
          </motion.div>
        </div>
      </motion.div>
      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}