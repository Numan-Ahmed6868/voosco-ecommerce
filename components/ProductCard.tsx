
import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus, Check, Zap } from 'lucide-react';

interface Props {
  product: Product;
}

export const ProductCard: React.FC<Props> = ({ product }) => {
  const { addToCart, cartItems } = useCart();
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [20, -20]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-20, 20]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isInCart = cartItems.some(item => item.id === product.id);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: -5 }}
      className="group relative h-[480px] glass rounded-[2.5rem] p-6 transition-all duration-500 hover:shadow-neon-blue hover:border-cyan-500/40"
    >
      {/* Background Glow Layer */}
      <div className="absolute -inset-2 rounded-[3rem] bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-600/10 opacity-0 blur-xl transition duration-700 group-hover:opacity-100"></div>
      
      <div className="relative flex flex-col h-full z-10" style={{ transform: "translateZ(50px)" }}>
        {/* Image Container with Floating Animation */}
        <div className="overflow-hidden rounded-3xl mb-6 aspect-square bg-white/5 relative">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {product.category === 'Beauty' && (
            <div className="absolute top-4 right-4 bg-purple-600/80 backdrop-blur-md p-2 rounded-full shadow-lg">
              <Zap size={14} className="text-white" fill="white" />
            </div>
          )}
        </div>
        
        <div className="flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-display font-black text-white group-hover:text-cyan-400 transition-colors leading-tight">
              {product.name}
            </h3>
            <span className="text-[10px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 font-bold uppercase tracking-widest">
              {product.category}
            </span>
          </div>
          
          <p className="text-sm text-slate-400 mb-8 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
          
          <div className="mt-auto flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Credits</span>
              <span className="text-2xl font-display font-black text-white">
                ${product.price.toFixed(2)}
              </span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: isInCart ? 'none' : '0 0 20px rgba(6,182,212,0.4)' }}
              whileTap={{ scale: 0.9, rotate: -2 }}
              onClick={() => addToCart(product)}
              className={`flex items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300 ${
                isInCart 
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                  : 'bg-white text-dark hover:bg-cyan-400 shadow-lg'
              }`}
            >
              {isInCart ? <Check size={24} strokeWidth={3} /> : <Plus size={24} strokeWidth={3} />}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
