import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import FarmerProductList from '../components/FarmerProductList';
import OrderList from '../components/OrderList';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || 'Fresh Produce',
  price: () => parseFloat(faker.commerce?.price?.() || '9.99'),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100) + 1,
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  street: () => faker.location?.streetAddress?.() || '123 Farm Lane',
  city: () => faker.location?.city?.() || 'Springfield',
  state: () => faker.location?.stateAbbr?.() || 'IL',
  zip: () => faker.location?.zipCode?.() || '62701',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateMockProducts = (count = 6) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: fake.productName(),
    description: faker.commerce?.productDescription?.() || 'Fresh farm produce',
    price: fake.price(),
    stock: fake.int({ min: 5, max: 50 }),
    status: faker.helpers?.arrayElement?.(['active', 'inactive', 'sold_out']) || 'active',
    location: `${fake.city()}, ${fake.state()}`,
    image: 'https://images.pexels.com/photos/32495172/pexels-photo-32495172.jpeg',
  }));
};

const generateMockOrders = (count = 4) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    customerName: fake.fullName(),
    customerEmail: faker.internet?.email?.() || 'customer@example.com',
    customerPhone: faker.phone?.number?.() || '+1 000 000 0000',
    shippingAddress: {
      street: fake.street(),
      city: fake.city(),
      state: fake.state(),
      zip: fake.zip(),
    },
    items: Array.from({ length: fake.int({ min: 1, max: 3 }) }, () => ({
      id: fake.uuid(),
      name: fake.productName(),
      quantity: fake.int({ min: 1, max: 5 }),
      unitPrice: fake.price(),
    })),
    status: faker.helpers?.arrayElement?.(['pending', 'confirmed', 'preparing']) || 'pending',
    orderDate: fake.recentDate(),
    deliveryDate: faker.date?.future?.({ days: 7 })?.toISOString?.() || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    totalAmount: 0,
  })).map(order => ({
    ...order,
    totalAmount: order.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0),
  }));
};

export default function FarmerDashboard() {
  const [products] = useState(() => generateMockProducts(6));
  const [orders] = useState(() => generateMockOrders(4));
  const [userRole] = useState('farmer');

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito']">
      <Header userRole={userRole} onLogout={handleLogout} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        className="container mx-auto px-4 md:px-6 py-8 md:py-12"
      >
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-[#52734D] mb-2"
          >
            Welcome Back, Farmer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-[#6C584C]"
          >
            Manage your products and track customer orders
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl p-6 shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),inset_4px_4px_8px_0_rgba(255,255,255,0.8),inset_-4px_-4px_8px_0_rgba(0,0,0,0.05)]"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#52734D]">Your Products</h2>
              <div className="flex items-center gap-2 text-[#A3B18A]">
                <Icon name="Package" className="w-6 h-6" />
                <span className="text-2xl font-bold">{products.length}</span>
              </div>
            </div>
            <FarmerProductList products={products} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl p-6 shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),inset_4px_4px_8px_0_rgba(255,255,255,0.8),inset_-4px_-4px_8px_0_rgba(0,0,0,0.05)]"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#52734D]">Recent Orders</h2>
              <div className="flex items-center gap-2 text-[#C97D60]">
                <Icon name="ShoppingBag" className="w-6 h-6" />
                <span className="text-2xl font-bold">{orders.length}</span>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <OrderList orders={orders} />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Link
            to="/add-product"
            className="inline-flex items-center gap-3 bg-[#52734D] text-white px-8 py-4 rounded-xl font-semibold shadow-[8px_8px_0_0_#6C584C] hover:shadow-[10px_10px_0_0_#6C584C] active:scale-95 transition-all duration-300 transform hover:-translate-y-1"
          >
            <Icon name="Plus" className="w-5 h-5" />
            Add New Product
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}