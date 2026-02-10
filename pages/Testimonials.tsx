
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-display font-black text-white mb-6"
          >
            COMMUNITY <span className="text-purple-500">VOICE</span>
          </motion.h1>
          <p className="text-slate-400 text-lg">
            See what our early adopters and cyber-enthusiasts have to say about the Voosco experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[32px] relative group hover:border-purple-500/30 transition-all"
            >
              <div className="absolute top-8 right-8 text-purple-600/20 group-hover:text-purple-500/30 transition-colors">
                <Quote size={48} fill="currentColor" />
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-2xl border-2 border-white/10" />
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-slate-500 text-sm">{t.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, starIdx) => (
                  <Star 
                    key={starIdx} 
                    size={16} 
                    fill={starIdx < t.rating ? "#d946ef" : "transparent"} 
                    className={starIdx < t.rating ? "text-purple-500" : "text-white/10"} 
                  />
                ))}
              </div>

              <p className="text-slate-300 leading-relaxed italic">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-24 glass p-12 rounded-[40px] text-center"
        >
          <h2 className="text-3xl font-display font-black text-white mb-6">BECOME PART OF THE FUTURE</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Your feedback helps us evolve. Share your Voosco story with the world and get rewarded.
          </p>
          <button className="px-10 py-4 bg-white text-dark font-black rounded-2xl hover:bg-cyan-400 transition-colors">
            SUBMIT YOUR REVIEW
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;
