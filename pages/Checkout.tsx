
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, ShoppingBag, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      alert("Order submitted to the Voosco Neural Network! (Demo Only)");
      clearCart();
      setIsProcessing(false);
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-48 pb-24 text-center">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto glass p-16 rounded-[3rem] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
            <div className="w-24 h-24 bg-cyan-500/10 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-neon-blue">
              <ShoppingBag size={48} className="text-cyan-400" />
            </div>
            <h2 className="text-4xl font-display font-black text-white mb-6 tracking-tighter uppercase">No Cargo Detected</h2>
            <p className="text-slate-400 mb-12 text-lg font-medium">Your neural uplink is connected, but your manifest is empty. Scan the catalog for essentials.</p>
            <Link to="/products">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-5 bg-white text-dark rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-2xl"
              >
                <Zap size={20} fill="currentColor" /> Initialize Shopping
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <Link to="/products" className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <span className="text-cyan-400 font-black text-xs tracking-widest uppercase">Transaction Portal</span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter">CHECKOUT</h1>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart List */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence initial={false}>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-8 group hover:border-cyan-500/20 transition-all"
                >
                  <div className="w-32 h-32 flex-shrink-0 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-2xl" />
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-cyan-600 rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg">
                      {item.quantity}
                    </div>
                  </div>
                  
                  <div className="flex-grow text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-2xl font-black text-white mb-1 group-hover:text-cyan-400 transition-colors">{item.name}</h3>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{item.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-display font-black text-white">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">${item.price.toFixed(2)} / unit</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-8">
                      <div className="flex items-center glass rounded-xl overflow-hidden border-white/5 p-1">
                        <motion.button 
                          whileTap={{ scale: 0.8 }}
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-white/10 text-white rounded-lg transition-colors"
                        >
                          <Minus size={18} />
                        </motion.button>
                        <span className="w-12 text-center text-white font-black text-lg">{item.quantity}</span>
                        <motion.button 
                          whileTap={{ scale: 0.8 }}
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-white/10 text-white rounded-lg transition-colors"
                        >
                          <Plus size={18} />
                        </motion.button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-2 text-slate-500 hover:text-red-400 transition-colors text-xs font-black uppercase tracking-widest"
                      >
                        <Trash2 size={16} /> Delete Protocol
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            <div className="flex justify-end">
              <button 
                onClick={clearCart}
                className="glass px-8 py-3 rounded-xl text-slate-400 hover:text-white text-xs font-black uppercase tracking-[0.2em] transition-all"
              >
                Reset Core Cart
              </button>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-10 rounded-[3rem] sticky top-32 border-cyan-500/20 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full"></div>
              
              <h3 className="text-2xl font-display font-black text-white mb-10 border-b border-white/5 pb-6 flex items-center gap-3">
                <Zap size={20} className="text-cyan-400" fill="currentColor" /> SUMMARY
              </h3>
              
              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Base Credits</span>
                  <span className="text-white font-black text-lg">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Warp Shipping</span>
                  <span className="text-emerald-400 font-black text-xs bg-emerald-500/10 px-3 py-1 rounded-full uppercase">Instant</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">System Tax</span>
                  <span className="text-white font-black text-lg">$0.00</span>
                </div>
                
                <div className="pt-8 border-t border-white/5 flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <span className="text-white text-sm font-black uppercase tracking-widest">GRAND TOTAL</span>
                    <span className="text-4xl font-display font-black text-cyan-400 leading-none">${totalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 text-right uppercase font-bold tracking-tighter">Prices in Galactic Credits (GC)</p>
                </div>
              </div>

              <div className="space-y-6">
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(6,182,212,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isProcessing}
                  onClick={handleCheckout}
                  className={`w-full py-6 rounded-2xl font-black text-lg shadow-xl transition-all flex items-center justify-center gap-4 ${
                    isProcessing ? 'bg-slate-800 text-slate-500' : 'bg-white text-dark'
                  }`}
                >
                  {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-slate-500 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>AUTHORIZE PAYMENT <CreditCard size={20} strokeWidth={3} /></>
                  )}
                </motion.button>
                <p className="text-[10px] text-center text-slate-500 font-bold uppercase tracking-widest px-4">
                  By authorizing, you agree to the Voosco Interstellar Trade Agreement v4.2
                </p>
              </div>

              <div className="mt-12 p-6 glass rounded-2xl border-emerald-500/10 bg-emerald-500/5 flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="text-emerald-400" size={24} />
                </div>
                <p className="text-[10px] text-emerald-400 uppercase font-black tracking-[0.2em] leading-tight">
                  Neural Encryption <br /> Verified & Secure
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
