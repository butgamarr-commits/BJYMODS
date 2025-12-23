
import React, { useState, useEffect } from 'react';
import { db, ref, onValue } from './firebase';
import { AppItem } from './types';
import UserPanel from './components/UserPanel';
import { Sparkles, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [apps, setApps] = useState<AppItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const appsRef = ref(db, 'apps');
    const unsubscribe = onValue(appsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const appsList: AppItem[] = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setApps(appsList.sort((a, b) => b.createdAt - a.createdAt));
      } else {
        setApps([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full"></div>

      <nav className="sticky top-0 z-50 px-6 py-4 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 vibrant-gradient rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/40 transform -rotate-6">
              <Sparkles className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black vibrant-text tracking-tighter">BJY MODS</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] font-black text-cyan-400">Exclusive Store</p>
            </div>
          </motion.div>
          
          <div className="flex gap-4">
            <div className="hidden md:flex items-center gap-1 text-slate-400 text-sm font-bold bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <Globe size={14} className="text-cyan-400" />
              GLOBAL ACCESS
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 relative z-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="h-[60vh] flex flex-col items-center justify-center gap-6"
            >
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-[3px] border-cyan-500/20 rounded-full"></div>
                <div className="absolute inset-0 border-[3px] border-t-cyan-400 rounded-full animate-spin"></div>
              </div>
              <p className="text-cyan-400 font-black tracking-[0.5em] animate-pulse text-xs">SYNCHRONIZING...</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <UserPanel apps={apps} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 text-center relative z-10">
        <div className="max-w-xl mx-auto border-t border-white/5 pt-8">
          <p className="vibrant-text font-black text-lg mb-2 italic">BJY MODS OFFICIAL</p>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-bold">&copy; 2025 POWERED BY FIREBASE • CLOUD SECURE</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
