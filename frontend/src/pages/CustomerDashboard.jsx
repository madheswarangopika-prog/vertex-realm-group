import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductTable from '../components/ProductTable';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Fresh Produce",
  price: () => parseFloat(faker.commerce?.price?.() || "3.99"),
  int: (options = { min: 1, max: 20 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 20) + 1,
  fullName: () => faker.person?.fullName?.() || "John Farmer",
  city: () => faker.location?.city?.() || "Springfield",
  state: () => faker.location?.stateAbbr?.() || "IL",
  avatar: () => "https://placehold.co/150x150/e2e8f0/64748b?text=User"
};

const generateProducts = (count = 12) => {
  const categories = ["Vegetables", "Fruits", "Herbs", "Grains", "Dairy", "Eggs"];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: fake.productName(),
    price: fake.price(),
    quantity: fake.int({ min: 5, max: 50 }),
    category: categories[Math.floor(Math.random() * categories.length)],
    farmerName: fake.fullName(),
    farmerAvatar: fake.avatar(),
    farmLocation: `${fake.city()}, ${fake.state()}`,
    image: "https://images.pexels.com/photos/32495172/pexels-photo-32495172.jpeg"
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function CustomerDashboard() {
  const [products] = useState(() => generateProducts(12));
  const [orderModal, setOrderModal] = useState(null);
  const [orderQty, setOrderQty] = useState(1);

  const handleOrder = (product) => {
    setOrderModal(product);
    setOrderQty(1);
  };

  const handlePlaceOrder = () => {
    console.log(`Ordered ${orderQty} of ${orderModal?.name}`);
    setOrderModal(null);
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito']">
      <Header userRole="customer" />
      
      <main className="container mx-auto px-4 md:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Fresh Market</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover locally grown produce from trusted farmers in your community
          </p>
        </motion.div>

        <ProductTable products={products} onOrder={handleOrder} />
      </main>

      <Footer />

      {orderModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setOrderModal(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl p-6 max-w-md w-full shadow-[12px_12px_24px_0_rgba(0,0,0,0.1)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-slate-900">Place Order</h3>
              <button
                onClick={() => setOrderModal(null)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <Icon name="X" className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Product</p>
                <p className="font-semibold text-slate-900">{orderModal.name}</p>
                <p className="text-sm text-slate-500">from {orderModal.farmerName}</p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Price</p>
                <p className="text-lg font-bold text-[#52734D]">${orderModal.price.toFixed(2)} per lb</p>
              </div>
              
              <div>
                <label className="block text-sm text-slate-600 mb-2">Quantity (lbs)</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setOrderQty(Math.max(1, orderQty - 1))}
                    className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                  >
                    <Icon name="Minus" className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">{orderQty}</span>
                  <button
                    onClick={() => setOrderQty(Math.min(orderModal.quantity, orderQty + 1))}
                    className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                  >
                    <Icon name="Plus" className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-slate-500 mt-1">Available: {orderModal.quantity} lbs</p>
              </div>
              
              <div className="pt-4">
                <motion.button
                  onClick={handlePlaceOrder}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#C97D60] text-white py-3 rounded-xl font-semibold shadow-[4px_4px_0_0_rgba(15,23,42,0.1)] hover:bg-[#A3B18A] active:scale-95 transition-all duration-300"
                >
                  Order {orderQty} lbs - ${(orderQty * orderModal.price).toFixed(2)}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default CustomerDashboard;