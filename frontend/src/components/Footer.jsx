import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Footer() {
  const socialLinks = [
    { name: 'Facebook', icon: 'Facebook' },
    { name: 'Twitter', icon: 'Twitter' },
    { name: 'Instagram', icon: 'Instagram' },
    { name: 'Linkedin', icon: 'Linkedin' }
  ];

  const footerLinks = [
    { label: 'Home', route: '/' },
    { label: 'Farmer Login', route: '/farmer-login' },
    { label: 'Customer Login', route: '/customer-login' }
  ];

  return (
    <footer className="bg-white font-['Nunito']">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 md:px-6 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-3xl font-bold text-[#52734D]">HarvestLink</h2>
            </Link>
            <p className="text-[#6C584C] text-lg leading-relaxed mb-8 max-w-md">
              Empowering farmers to sell directly to consumers with fresh, local, and transparent food commerce.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-[#EFD6AC] rounded-xl flex items-center justify-center shadow-[8px_8px_0_0_#C97D60] hover:shadow-[6px_6px_0_0_#C97D60] active:shadow-[4px_4px_0_0_#C97D60] transition-all duration-300"
                >
                  <Icon name={social.icon} className="w-5 h-5 text-[#6C584C]" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#52734D] mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.route}
                    className="text-[#6C584C] hover:text-[#52734D] transition-colors duration-300 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#52734D] mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Icon name="Mail" className="w-5 h-5 text-[#C97D60] mt-1" />
                <span className="text-[#6C584C]">hello@harvestlink.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <Icon name="Phone" className="w-5 h-5 text-[#C97D60] mt-1" />
                <span className="text-[#6C584C]">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start space-x-3">
                <Icon name="MapPin" className="w-5 h-5 text-[#C97D60] mt-1" />
                <span className="text-[#6C584C]">Farm Country, USA</span>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-[#A3B18A] border-opacity-30"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-[#6C584C] mb-4 md:mb-0">
              © 2024 HarvestLink. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="#" className="text-[#6C584C] hover:text-[#52734D] transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
              <Link to="#" className="text-[#6C584C] hover:text-[#52734D] transition-colors duration-300 text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}

export default Footer;