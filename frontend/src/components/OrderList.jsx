import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  productName: () => faker.commerce?.productName?.() || 'Fresh Produce',
  price: () => parseFloat(faker.commerce?.price?.() || '9.99'),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 10 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 10) + 1,
  street: () => faker.location?.streetAddress?.() || '123 Farm Lane',
  city: () => faker.location?.city?.() || 'Springfield',
  state: () => faker.location?.stateAbbr?.() || 'IL',
  zip: () => faker.location?.zipCode?.() || '62701',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const statusConfig = {
  pending: { color: 'bg-amber-100 text-amber-800', icon: 'Clock' },
  confirmed: { color: 'bg-blue-100 text-blue-800', icon: 'CheckCircle' },
  preparing: { color: 'bg-purple-100 text-purple-800', icon: 'Package' },
  shipped: { color: 'bg-indigo-100 text-indigo-800', icon: 'Truck' },
  delivered: { color: 'bg-green-100 text-green-800', icon: 'CheckCircle2' },
  cancelled: { color: 'bg-red-100 text-red-800', icon: 'XCircle' },
};

function OrderList({ orders: propOrders }) {
  const [localOrders, setLocalOrders] = useState(() => {
    if (propOrders) return propOrders;
    return Array.from({ length: 8 }, () => ({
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
      items: Array.from({ length: fake.int({ min: 1, max: 4 }) }, () => ({
        id: fake.uuid(),
        name: fake.productName(),
        quantity: fake.int({ min: 1, max: 5 }),
        unitPrice: fake.price(),
      })),
      status: faker.helpers?.arrayElement?.(['pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled']) || 'pending',
      orderDate: fake.recentDate(),
      deliveryDate: faker.date?.future?.({ days: 7 })?.toISOString?.() || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      totalAmount: 0,
    })).map(order => ({
      ...order,
      totalAmount: order.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0),
    }));
  });

  const [filter, setFilter] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const orders = propOrders || localOrders;

  const filteredOrders = orders.filter(order => 
    filter === 'all' || order.status === filter
  );

  const updateOrderStatus = (orderId, newStatus) => {
    if (propOrders) return;
    setLocalOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <div className="min-h-screen bg-white font-['Nunito'] p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Recent Orders</h1>
          <p className="text-gray-600">Manage and track your farm-to-customer deliveries</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 flex flex-wrap gap-3"
        >
          {['all', 'pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 transform active:scale-95 ${
                filter === status
                  ? 'bg-[#52734D] text-white shadow-[6px_6px_0_0_#6C584C]'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-[4px_4px_0_0_#E5E7EB]'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          <AnimatePresence>
            {filteredOrders.map(order => {
              const status = statusConfig[order.status];
              const isExpanded = expandedOrder === order.id;
              
              return (
                <motion.div
                  key={order.id}
                  variants={itemVariants}
                  layout
                  className="bg-white rounded-xl shadow-[8px_8px_0_0_#E5E7EB] border-2 border-gray-200 overflow-hidden"
                >
                  <div 
                    className="p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-300"
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{order.customerName}</h3>
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${status.color}`}>
                            <Icon name={status.icon} className="w-4 h-4" />
                            {order.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Icon name="Mail" className="w-4 h-4" />
                            {order.customerEmail}
                          </div>
                          <div className="flex items-center gap-2">
                            <Icon name="Phone" className="w-4 h-4" />
                            {order.customerPhone}
                          </div>
                          <div className="flex items-center gap-2">
                            <Icon name="Calendar" className="w-4 h-4" />
                            {new Date(order.orderDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">${order.totalAmount.toFixed(2)}</div>
                        <div className="text-sm text-gray-500">{order.items.length} items</div>
                      </div>
                      <Icon 
                        name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
                        className="w-5 h-5 text-gray-400" 
                      />
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="border-t border-gray-200"
                      >
                        <div className="p-6">
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3">Order Items</h4>
                              <div className="space-y-3">
                                {order.items.map(item => (
                                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <div>
                                      <div className="font-medium text-gray-900">{item.name}</div>
                                      <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                                    </div>
                                    <div className="text-right">
                                      <div className="font-medium">${(item.quantity * item.unitPrice).toFixed(2)}</div>
                                      <div className="text-sm text-gray-500">${item.unitPrice.toFixed(2)} each</div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3">Shipping Address</h4>
                              <div className="p-4 bg-gray-50 rounded-lg">
                                <p className="text-gray-700">{order.shippingAddress.street}</p>
                                <p className="text-gray-700">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                              </div>
                              
                              <h4 className="font-semibold text-gray-900 mb-3 mt-4">Delivery Timeline</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Order Date:</span>
                                  <span className="font-medium">{new Date(order.orderDate).toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Expected Delivery:</span>
                                  <span className="font-medium">{new Date(order.deliveryDate).toLocaleDateString()}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {!propOrders && (
                            <div className="mt-6 flex gap-3">
                              {order.status === 'pending' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'confirmed')}
                                  className="px-4 py-2 bg-[#52734D] text-white rounded-xl font-medium shadow-[4px_4px_0_0_#6C584C] hover:shadow-[6px_6px_0_0_#6C584C] transform hover:translate-x-[-2px] hover:translate-y-[-2px] active:scale-95 transition-all duration-300"
                                >
                                  Confirm Order
                                </button>
                              )}
                              {order.status === 'confirmed' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'preparing')}
                                  className="px-4 py-2 bg-[#C97D60] text-white rounded-xl font-medium shadow-[4px_4px_0_0_#A0522D] hover:shadow-[6px_6px_0_0_#A0522D] transform hover:translate-x-[-2px] hover:translate-y-[-2px] active:scale-95 transition-all duration-300"
                                >
                                  Start Preparing
                                </button>
                              )}
                              {order.status === 'preparing' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'shipped')}
                                  className="px-4 py-2 bg-[#A3B18A] text-white rounded-xl font-medium shadow-[4px_4px_0_0_#7A8B6B] hover:shadow-[6px_6px_0_0_#7A8B6B] transform hover:translate-x-[-2px] hover:translate-y-[-2px] active:scale-95 transition-all duration-300"
                                >
                                  Mark as Shipped
                                </button>
                              )}
                              {order.status === 'shipped' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'delivered')}
                                  className="px-4 py-2 bg-[#52734D] text-white rounded-xl font-medium shadow-[4px_4px_0_0_#6C584C] hover:shadow-[6px_6px_0_0_#6C584C] transform hover:translate-x-[-2px] hover:translate-y-[-2px] active:scale-95 transition-all duration-300"
                                >
                                  Mark as Delivered
                                </button>
                              )}
                              {['pending', 'confirmed', 'preparing'].includes(order.status) && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'cancelled')}
                                  className="px-4 py-2 bg-red-500 text-white rounded-xl font-medium shadow-[4px_4px_0_0_#DC2626] hover:shadow-[6px_6px_0_0_#DC2626] transform hover:translate-x-[-2px] hover:translate-y-[-2px] active:scale-95 transition-all duration-300"
                                >
                                  Cancel Order
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Icon name="Package" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No orders found</h3>
            <p className="text-gray-500">Try adjusting your filter to see more orders.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default OrderList;