
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle, Github, Twitter, Instagram, Zap } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-dark/80 pt-20 pb-10 border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white">
                <Zap size={18} fill="white" />
              </div>
              <span className="text-xl font-display font-black tracking-tighter text-white">VOOSCO</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering the modern world with cutting-edge lifestyle technology and premium beauty innovations. Experience the future of shopping.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">All Products</Link></li>
              <li><Link to="/testimonials" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Testimonials</Link></li>
              <li><Link to="/checkout" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Your Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail size={16} className="text-cyan-400" />
                <span>{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone size={16} className="text-cyan-400" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="pt-2">
                <a 
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 glass rounded-xl text-xs font-bold text-white hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                >
                  <MessageCircle size={16} fill="currentColor" className="text-emerald-500" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe to get early access to new releases.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 rounded-lg bg-cyan-600 text-white text-xs font-bold">Join</button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 Voosco LLC. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
