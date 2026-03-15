import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProductTable({ products = [], onOrder }) {
  return (
    <div className="w-full font-['Nunito']">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white rounded-xl shadow-[8px_8px_0_0_rgba(15,23,42,0.1),16px_16px_0_0_rgba(15,23,42,0.05),24px_24px_0_0_rgba(15,23,42,0.03),32px_32px_0_0_rgba(15,23,42,0.02)] overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#52734D] text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold tracking-wide">Crop</th>
                <th className="px-6 py-4 text-left text-sm font-semibold tracking-wide">Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold tracking-wide">Quantity</th>
                <th className="px-6 py-4 text-left text-sm font-semibold tracking-wide">Farmer</th>
                <th className="px-6 py-4 text-left text-sm font-semibold tracking-wide">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product, index) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-[#EFD6AC]/20 transition-colors duration-300"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image || 'https://images.pexels.com/photos/32495172/pexels-photo-32495172.jpeg'}
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/150x150/EFD6AC/6C584C?text=Crop';
                        }}
                      />
                      <div>
                        <div className="font-semibold text-slate-900">{product.name}</div>
                        <div className="text-sm text-slate-600">{product.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-lg font-bold text-[#52734D]">${product.price}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Icon name="Package" className="w-4 h-4 text-[#6C584C]" />
                      <span className="font-medium text-slate-700">{product.quantity} lbs</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.farmerAvatar || 'https://placehold.co/150x150/e2e8f0/64748b?text=Farmer'}
                        alt={product.farmerName}
                        className="w-10 h-10 rounded-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=Farmer';
                        }}
                      />
                      <div>
                        <div className="font-medium text-slate-900">{product.farmerName}</div>
                        <div className="text-sm text-slate-500">{product.farmLocation}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <motion.button
                      onClick={() => onOrder(product)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-[#C97D60] text-white font-semibold rounded-xl shadow-[4px_4px_0_0_rgba(15,23,42,0.1),8px_8px_0_0_rgba(15,23,42,0.05)] hover:bg-[#A3B18A] active:shadow-[2px_2px_0_0_rgba(15,23,42,0.1)] transition-all duration-300 flex items-center gap-2"
                    >
                      <Icon name="ShoppingCart" className="w-4 h-4" />
                      Order
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {products.length === 0 && (
          <div className="text-center py-12">
            <Icon name="PackageX" className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600">No products available</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}