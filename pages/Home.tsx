
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Sparkles, Cpu } from 'lucide-react';
import { MotionSection } from '../components/MotionSection';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="pb-20 pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 blur-[180px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[180px] rounded-full animate-pulse-slow delay-1000"></div>

        {/* Floating Particles Overlay (CSS only for perf) */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-20 left-1/3 w-2 h-2 bg-cyan-400 rounded-full animate-float"></div>
          <div className="absolute bottom-40 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-float delay-700"></div>
          <div className="absolute top-1/2 left-10 w-2 h-2 bg-blue-400 rounded-full animate-float delay-1500"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-6 py-2 glass rounded-full text-cyan-400 text-xs font-black tracking-[0.3em] uppercase mb-10 border-cyan-500/20"
            >
              <Cpu size={14} className="animate-spin-slow" />
              Neural Shopping Protocol v2.5
            </motion.div>
            
            <h1 className="text-6xl md:text-[9rem] font-display font-black text-white leading-[0.85] mb-12 tracking-tighter">
              VOOSCO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient">CORE</span>
            </h1>

            <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed mb-12 font-medium">
              Hardware for the hyper-human lifestyle. Precision engineered beauty, tools, and automotive innovations for the next century.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/products">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(14, 165, 233, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white text-dark rounded-2xl font-black text-lg flex items-center gap-4 transition-all"
                >
                  Enter Marketplace <ArrowRight size={22} strokeWidth={3} />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 glass text-white rounded-2xl font-black text-lg border-white/20 transition-all"
                >
                  Support Node
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Orders Processed', value: '450K+' },
              { label: 'Uptime', value: '99.9%' },
              { label: 'Delivery Speed', value: 'Sub-2h' },
              { label: 'Customer Trust', value: 'Level 5' },
            ].map((stat, i) => (
              <MotionSection key={i} delay={i * 0.1} className="text-center">
                <h4 className="text-4xl md:text-5xl font-display font-black text-white mb-2">{stat.value}</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-32 bg-white/[0.01]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <MotionSection>
              <span className="text-cyan-400 font-black text-xs tracking-widest uppercase mb-4 block">Top Protocols</span>
              <h2 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter">PRIME ASSETS</h2>
            </MotionSection>
            <Link to="/products" className="group flex items-center gap-3 text-white font-black mt-8 md:mt-0 glass px-6 py-3 rounded-xl hover:bg-cyan-500 hover:text-dark transition-all">
              FULL ARCHIVE <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PRODUCTS.slice(0, 3).map((product, i) => (
              <MotionSection key={product.id} delay={i * 0.15}>
                <ProductCard product={product} />
              </MotionSection>
            ))}
          </div>
        </div>
      </section>

      {/* Branding / Partners */}
      <section className="py-20 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
            <span className="text-2xl font-display font-black tracking-tighter">CYBERPUNK</span>
            <span className="text-2xl font-display font-black tracking-tighter">NEURO-TECH</span>
            <span className="text-2xl font-display font-black tracking-tighter">VOID</span>
            <span className="text-2xl font-display font-black tracking-tighter">PHANTOM</span>
            <span className="text-2xl font-display font-black tracking-tighter">QUANTUM</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
