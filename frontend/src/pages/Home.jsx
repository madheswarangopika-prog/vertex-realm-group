import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { lazy, Suspense } from 'react';
import Header from '../components/Header';

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-['Nunito']">
      <Header />
      <main>
        <section className="relative min-h-[80vh] flex items-center justify-center px-4 py-12 md:py-24">
          <div className="absolute inset-0 bg-gradient-to-br from-[#52734D]/10 via-[#EFD6AC]/10 to-[#C97D60]/10" />
          <div className="absolute top-8 left-8 opacity-20">
            <Icon name="Wheat" className="w-24 h-24 text-[#52734D]" />
          </div>
          <div className="absolute bottom-8 right-8 opacity-20">
            <Icon name="Leaf" className="w-24 h-24 text-[#6C584C]" />
          </div>
          <div className="absolute top-16 right-16 opacity-15">
            <Icon name="Tractor" className="w-32 h-32 text-[#A3B18A]" />
          </div>
          <div className="absolute bottom-16 left-16 opacity-15">
            <Icon name="Sprout" className="w-28 h-28 text-[#C97D60]" />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
            className="relative z-10 max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex justify-center mb-6"
            >
              <div className="bg-[#52734D] rounded-full p-6 shadow-[8px_8px_0_0_#6C584C,16px_16px_0_0_#A3B18A]">
                <Icon name="Store" className="w-16 h-16 text-white" />
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter"
            >
              HarvestLink
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xl md:text-2xl text-slate-700 max-w-2xl mx-auto"
            >
              Connecting Farms to Your Table
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
            >
              <Link 
                to="/farmer-login"
                className="group bg-[#52734D] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-[8px_8px_0_0_#6C584C,16px_16px_0_0_#A3B18A] hover:shadow-[12px_12px_0_0_#6C584C,24px_24px_0_0_#A3B18A] active:scale-95 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-3"
              >
                <Icon name="Tractor" className="w-6 h-6" />
                I'm a Farmer
              </Link>
              
              <Link 
                to="/customer-login"
                className="group bg-[#C97D60] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-[8px_8px_0_0_#A0522D,16px_16px_0_0_#EFD6AC] hover:shadow-[12px_12px_0_0_#A0522D,24px_24px_0_0_#EFD6AC] active:scale-95 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-3"
              >
                <Icon name="ShoppingBag" className="w-6 h-6" />
                I'm a Customer
              </Link>
            </motion.div>
          </motion.div>
        </section>
        
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#EFD6AC]/20 to-[#A3B18A]/20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="container mx-auto px-4 md:px-6 max-w-4xl text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Fresh Food, Direct from Local Farms
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              HarvestLink bridges the gap between passionate farmers and conscious consumers. 
              Discover seasonal produce, support local agriculture, and enjoy the taste of food 
              that hasn't traveled thousands of miles to reach your plate.
            </p>
          </motion.div>
        </section>
      </main>
      
      <Suspense fallback={<div className="h-64" />}>
        <Footer />
      </Suspense>
    </div>
  );
}