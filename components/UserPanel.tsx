
import React from 'react';
import { AppItem } from '../types';
import { Box, Star, Zap, ShieldCheck, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

interface UserPanelProps {
  apps: AppItem[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

const UserPanel: React.FC<UserPanelProps> = ({ apps }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Dynamic Hero Section for BJY MODS */}
      <section className="relative py-24 px-8 rounded-[3.5rem] overflow-hidden text-center glass-card border-none shadow-[0_0_80px_rgba(34,211,238,0.1)]">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-600/10 to-pink-500/10 animate-gradient"></div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="relative z-10"
        >
          <div className="flex justify-center mb-8">
            <span className="px-6 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-[10px] font-black text-cyan-400 uppercase tracking-[0.5em] shadow-[0_0_20px_rgba(34,211,238,0.2)]">
              Official Distribution
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-white">
            UNLEASH <span className="vibrant-text">MODS</span><br/>
            WITH <span className="vibrant-text">BJY</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-bold leading-relaxed">
            The most powerful mods and applications curated specifically for you. High speed, fully secure, and updated daily.
          </p>
          
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 px-6 py-3 rounded-2xl border border-white/10 font-bold text-sm">
              <Zap size={16} className="text-yellow-400 fill-yellow-400" />
              Lightning Fast
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-6 py-3 rounded-2xl border border-white/10 font-bold text-sm">
              <ShieldCheck size={16} className="text-cyan-400" />
              Fully Verified
            </div>
          </div>
        </motion.div>
      </section>

      {/* App Grid */}
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-2xl font-black uppercase tracking-widest text-white flex items-center gap-3">
            <Box className="text-cyan-400" size={24} />
            Available Mods
          </h3>
          <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent mx-6"></div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {apps.length === 0 ? (
            <div className="col-span-full py-40 text-center glass-card rounded-[3rem]">
              <Box className="w-24 h-24 mx-auto text-slate-800 mb-8 animate-bounce" />
              <p className="text-slate-500 text-2xl font-black tracking-widest uppercase">The library is currently empty.</p>
            </div>
          ) : (
            apps.map((app) => (
              <motion.div 
                key={app.id} 
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                className="glass-card p-10 rounded-[3rem] relative overflow-hidden group border-white/5 transition-all duration-300"
              >
                {/* Visual Flair */}
                <div className="absolute top-0 right-0 w-40 h-40 vibrant-gradient opacity-0 group-hover:opacity-20 blur-[80px] transition-opacity duration-700"></div>

                <div className="flex flex-col h-full">
                  <div className="flex items-start gap-6 mb-10">
                    <div className="relative shrink-0">
                      <div className="absolute inset-0 vibrant-gradient blur-xl opacity-30 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <img 
                        src={app.logoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(app.name)}&background=random&size=128`} 
                        alt={app.name}
                        className="w-24 h-24 rounded-[2rem] object-cover relative z-10 shadow-2xl ring-1 ring-white/20 transform group-hover:rotate-6 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-white mb-3 leading-tight tracking-tight group-hover:vibrant-text transition-all">
                        {app.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1 text-[10px] font-black text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-lg border border-yellow-400/20 uppercase tracking-widest">
                          <Star size={10} fill="currentColor" />
                          Premium
                        </div>
                        <div className="flex items-center gap-1 text-[10px] font-black text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-lg border border-cyan-400/20 uppercase tracking-widest">
                          <Download size={10} />
                          v1.0
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <a 
                      href={app.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full h-16 vibrant-gradient hover:brightness-110 text-white rounded-2xl flex items-center justify-center gap-3 font-black text-xl transition-all shadow-2xl shadow-cyan-500/20 active:scale-95 uppercase tracking-[0.2em]"
                    >
                      <Zap size={22} className="fill-white" />
                      GET APPS
                      <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default UserPanel;
