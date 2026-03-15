import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProductForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    cropName: '',
    price: '',
    quantity: '',
    unit: 'kg',
    description: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.cropName.trim()) newErrors.cropName = 'Crop name is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.quantity || parseInt(formData.quantity) <= 0) newErrors.quantity = 'Valid quantity is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      ...formData,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity)
    });
    setFormData({ cropName: '', price: '', quantity: '', unit: 'kg', description: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
      className="w-full max-w-2xl mx-auto bg-white p-8 rounded-[48px] shadow-[12px_12px_24px_0_rgba(0,0,0,0.1),inset_4px_4px_8px_0_rgba(255,255,255,0.8),inset_-4px_-4px_8px_0_rgba(0,0,0,0.05)] font-['Nunito']"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-3xl font-bold text-[#52734D] mb-8 text-center"
      >
        Add New Product
      </motion.h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <label className="block text-sm font-semibold text-[#6C584C] mb-2">
            Crop Name
          </label>
          <div className="relative">
            <Icon
              name="Leaf"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A3B18A]"
            />
            <input
              type="text"
              name="cropName"
              value={formData.cropName}
              onChange={handleChange}
              placeholder="e.g., Organic Tomatoes"
              className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 ${errors.cropName ? 'border-[#C97D60]' : 'border-[#EFD6AC]'} focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A]`}
            />
          </div>
          {errors.cropName && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-[#C97D60]"
            >
              {errors.cropName}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div>
            <label className="block text-sm font-semibold text-[#6C584C] mb-2">
              Price per Unit
            </label>
            <div className="relative">
              <Icon
                name="DollarSign"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A3B18A]"
              />
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 ${errors.price ? 'border-[#C97D60]' : 'border-[#EFD6AC]'} focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A]`}
              />
            </div>
            {errors.price && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-sm text-[#C97D60]"
              >
                {errors.price}
              </motion.p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#6C584C] mb-2">
              Quantity
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Icon
                  name="Scale"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A3B18A]"
                />
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 ${errors.quantity ? 'border-[#C97D60]' : 'border-[#EFD6AC]'} focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A]`}
                />
              </div>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                className="px-4 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A]"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
                <option value="units">units</option>
                <option value="bundles">bundles</option>
                <option value="boxes">boxes</option>
              </select>
            </div>
            {errors.quantity && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-sm text-[#C97D60]"
              >
                {errors.quantity}
              </motion.p>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-semibold text-[#6C584C] mb-2">
            Description (Optional)
          </label>
          <div className="relative">
            <Icon
              name="FileText"
              className="absolute left-4 top-6 w-5 h-5 text-[#A3B18A]"
            />
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your product, growing methods, or any special details..."
              rows="4"
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-[#EFD6AC] focus:border-[#52734D] focus:outline-none transition-all duration-300 bg-[#FFFDF5] text-[#0F172A] placeholder:text-[#A3B18A] resize-none"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4 pt-4"
        >
          <button
            type="submit"
            className="flex-1 bg-[#52734D] text-white py-4 px-8 rounded-xl font-semibold shadow-[8px_8px_0_0_#3A4A36] hover:shadow-[6px_6px_0_0_#3A4A36] active:shadow-[4px_4px_0_0_#3A4A36] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Icon name="Plus" className="w-5 h-5" />
            Add Product
          </button>
          <button
            type="button"
            onClick={() => setFormData({ cropName: '', price: '', quantity: '', unit: 'kg', description: '' })}
            className="px-8 py-4 rounded-xl border-2 border-[#A3B18A] text-[#6C584C] font-semibold hover:bg-[#EFD6AC] hover:border-[#52734D] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Icon name="RotateCcw" className="w-5 h-5" />
            Reset
          </button>
        </motion.div>
      </form>
    </motion.div>
  );
}