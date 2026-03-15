import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function FarmerProductList({ products }) {
  const [filter, setFilter] = useState('all');

  const filteredProducts = products?.filter(product => {
    if (filter === 'all') return true;
    return product.status === filter;
  }) || [];

  const statusColors = {
    active: 'bg-[#52734D] text-white',
    inactive: 'bg-[#6C584C] text-white',
    sold_out: 'bg-[#C97D60] text-white'
  };

  const statusLabels = {
    active: 'Active',
    inactive: 'Inactive',
    sold_out: 'Sold Out'
  };

  return (
    <div className="w-full font-['Nunito']">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">My Products</h2>
          <div className="flex gap-2">
            {['all', 'active', 'inactive', 'sold_out'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 transform active:scale-95 ${
                  filter === status
                    ? 'bg-[#52734D] text-white shadow-[4px_4px_0_0_#050506]'
                    : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-slate-300 shadow-[4px_4px_0_0_#e2e8f0]'
                }`}
              >
                {status === 'all' ? 'All' : statusLabels[status]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-12"
          >
            <div className="mb-4">
              <Icon name="Package" className="w-16 h-16 mx-auto text-slate-400" />
            </div>
            <p className="text-slate-600 text-lg">No products found</p>
            <p className="text-slate-500 mt-2">Try adjusting your filters or add new products</p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-[8px_8px_0_0_#e2e8f0] hover:shadow-[12px_12px_0_0_#cbd5e1] transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="relative mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-xl"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Product';
                      }}
                    />
                    <span className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-medium ${statusColors[product.status]}`}>
                      {statusLabels[product.status]}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                  <p className="text-slate-600 mb-4 line-clamp-2">{product.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-[#52734D]">${product.price}</span>
                    <span className="text-slate-500 text-sm">Stock: {product.stock}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4 text-slate-500 text-sm">
                    <Icon name="MapPin" className="w-4 h-4" />
                    <span>{product.location}</span>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-[#52734D] text-white py-2 px-4 rounded-xl font-medium transition-all duration-300 transform active:scale-95 shadow-[4px_4px_0_0_#050506] hover:shadow-[6px_6px_0_0_#050506]">
                      Edit
                    </button>
                    <button className="flex-1 bg-white text-slate-700 border-2 border-slate-200 py-2 px-4 rounded-xl font-medium transition-all duration-300 transform active:scale-95 hover:border-slate-300 shadow-[4px_4px_0_0_#e2e8f0]">
                      View
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FarmerProductList;