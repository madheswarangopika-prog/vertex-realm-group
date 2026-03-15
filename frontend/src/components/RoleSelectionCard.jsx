import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function RoleSelectionCard({ onFarmerClick, onCustomerClick }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-['Nunito']">
      <div className="max-w-4xl w-full space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900">
            Choose Your Role
          </h1>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto">
            Join HarvestLink to connect fresh farm produce with local communities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onFarmerClick}
            className="group relative overflow-hidden rounded-[48px] bg-[#EFD6AC] p-8 text-left shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),-12px_-12px_24px_0_rgba(255,255,255,0.7)] transition-all duration-300 hover:shadow-[16px_16px_32px_0_rgba(0,0,0,0.15),-16px_-16px_32px_0_rgba(255,255,255,0.8)] active:scale-95"
          >
            <div className="flex flex-col space-y-6">
              <div className="flex items-center space-x-4">
                <div className="rounded-full bg-[#52734D]/20 p-4">
                  <Icon name="Tractor" className="h-12 w-12 text-[#52734D]" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">I'm a Farmer</h2>
                  <p className="text-slate-700">Sell your fresh produce directly</p>
                </div>
              </div>
              <div className="space-y-3 text-slate-700">
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" className="h-5 w-5 text-[#52734D]" />
                  <span>List your farm products</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" className="h-5 w-5 text-[#52734D]" />
                  <span>Set your own prices</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" className="h-5 w-5 text-[#52734D]" />
                  <span>Connect with local buyers</span>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-white/50 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium text-slate-800">
                  Join thousands of farmers already selling on HarvestLink
                </p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCustomerClick}
            className="group relative overflow-hidden rounded-[48px] bg-[#C97D60] p-8 text-left shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),-12px_-12px_24px_0_rgba(255,255,255,0.7)] transition-all duration-300 hover:shadow-[16px_16px_32px_0_rgba(0,0,0,0.15),-16px_-16px_32px_0_rgba(255,255,255,0.8)] active:scale-95"
          >
            <div className="flex flex-col space-y-6">
              <div className="flex items-center space-x-4">
                <div className="rounded-full bg-white/30 p-4">
                  <Icon name="ShoppingBag" className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">I'm a Customer</h2>
                  <p className="text-white/90">Buy fresh from local farms</p>
                </div>
              </div>
              <div className="space-y-3 text-white/90">
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" className="h-5 w-5 text-white" />
                  <span>Discover local farmers</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" className="h-5 w-5 text-white" />
                  <span>Get farm-fresh produce</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" className="h-5 w-5 text-white" />
                  <span>Support local agriculture</span>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium text-white">
                  Access the freshest produce straight from the farm
                </p>
              </div>
            </div>
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center pt-8"
        >
          <p className="text-slate-600">
            By continuing, you agree to our{' '}
            <span className="text-[#52734D] font-medium hover:underline cursor-pointer">
              Terms of Service
            </span>{' '}
            and{' '}
            <span className="text-[#52734D] font-medium hover:underline cursor-pointer">
              Privacy Policy
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default RoleSelectionCard;