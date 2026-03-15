import React, { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  cropName: () => faker.commerce?.productName?.() || 'Organic Produce',
  price: () => parseFloat(faker.commerce?.price?.() || '5.99'),
  quantity: () => faker.number?.int?.({ min: 1, max: 100 }) || 10,
  date: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString()
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Footer = lazy(() => import('../components/Footer'));

export default function AddProduct() {
  const navigate = useNavigate();

  const handleSubmit = (productData) => {
    const newProduct = {
      id: fake.uuid(),
      crop_name: productData.cropName,
      price: productData.price,
      quantity: productData.quantity,
      farmer_id: 1,
      created_at: fake.date()
    };
    console.log('Product added:', newProduct);
    navigate('/farmer-dashboard');
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito']">
      <Header userRole="farmer" />
      
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6"
            >
              <img
                src="https://images.pexels.com/photos/7782941/pexels-photo-7782941.jpeg"
                alt="Farmer with produce"
                className="w-32 h-32 mx-auto rounded-[48px] shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),inset_4px_4px_8px_0_rgba(255,255,255,0.8),inset_-4px_-4px_8px_0_rgba(0,0,0,0.05)] object-cover"
                onError={(e) => (e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=Farm')
                }
              />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-[#52734D] mb-4"
            >
              Add New Product
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-[#6C584C] max-w-2xl mx-auto"
            >
              Share your fresh harvest with the community. Fill in the details below to list your product on the marketplace.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8, type: 'spring', stiffness: 80 }}
            className="bg-white p-8 md:p-12 rounded-[48px] shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),inset_4px_4px_8px_0_rgba(255,255,255,0.8),inset_-4px_-4px_8px_0_rgba(0,0,0,0.05)]"
          >
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const data = {
                cropName: formData.get('cropName'),
                price: parseFloat(formData.get('price')),
                quantity: parseInt(formData.get('quantity')),
                unit: formData.get('unit'),
                description: formData.get('description')
              };
              handleSubmit(data);
            }} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-semibold text-[#6C584C] mb-3">
                    <Icon name="Leaf" className="w-4 h-4 inline mr-2" />
                    Crop Name *
                  </label>
                  <input
                    name="cropName"
                    type="text"
                    required
                    placeholder="e.g., Organic Cherry Tomatoes"
                    className="w-full px-6 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A] shadow-[4px_4px_0_0_#efd6ac]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#6C584C] mb-3">
                    <Icon name="DollarSign" className="w-4 h-4 inline mr-2" />
                    Price per Unit *
                  </label>
                  <input
                    name="price"
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    placeholder="5.99"
                    className="w-full px-6 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A] shadow-[4px_4px_0_0_#efd6ac]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#6C584C] mb-3">
                    <Icon name="Scale" className="w-4 h-4 inline mr-2" />
                    Quantity *
                  </label>
                  <input
                    name="quantity"
                    type="number"
                    min="1"
                    required
                    placeholder="50"
                    className="w-full px-6 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A] shadow-[4px_4px_0_0_#efd6ac]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#6C584C] mb-3">
                    <Icon name="Package" className="w-4 h-4 inline mr-2" />
                    Unit
                  </label>
                  <select
                    name="unit"
                    defaultValue="kg"
                    className="w-full px-6 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] shadow-[4px_4px_0_0_#efd6ac]"
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="lbs">Pounds (lbs)</option>
                    <option value="units">Units</option>
                    <option value="bundles">Bundles</option>
                    <option value="boxes">Boxes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#6C584C] mb-3">
                  <Icon name="FileText" className="w-4 h-4 inline mr-2" />
                  Description (Optional)
                </label>
                <textarea
                  name="description"
                  rows="4"
                  placeholder="Describe your product, growing methods, or any special details..."
                  className="w-full px-6 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A] shadow-[4px_4px_0_0_#efd6ac] resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#52734D] text-white py-4 px-8 rounded-xl font-bold text-lg shadow-[8px_8px_0_0_#3A4A36] hover:shadow-[6px_6px_0_0_#3A4A36] active:shadow-[4px_4px_0_0_#3A4A36] active:scale-95 transition-all duration-200 flex items-center justify-center gap-3"
                >
                  <Icon name="Plus" className="w-6 h-6" />
                  Add Product
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/farmer-dashboard')}
                  className="px-8 py-4 rounded-xl border-2 border-[#A3B18A] text-[#6C584C] font-bold text-lg hover:bg-[#EFD6AC] hover:border-[#52734D] active:scale-95 transition-all duration-200 flex items-center justify-center gap-3"
                >
                  <Icon name="ArrowLeft" className="w-5 h-5" />
                  Back to Dashboard
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </main>

      <Suspense fallback={<div className="h-64" />}>
        <Footer />
      </Suspense>
    </div>
  );
}