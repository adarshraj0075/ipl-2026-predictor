import { motion } from 'framer-motion';
import { Loader2, Zap } from 'lucide-react';

export default function PredictButton({ onClick, disabled, loading }) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden group w-full sm:w-auto px-12 py-5 rounded-2xl font-bold text-lg tracking-wide transition-all ${
        disabled 
          ? 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-70' 
          : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg cursor-pointer'
      }`}
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
      
      <div className="relative flex items-center justify-center gap-3">
        {loading ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Analyzing match...</span>
          </>
        ) : (
          <>
            <Zap className="w-6 h-6" />
            <span>PREDICT OUTCOME</span>
          </>
        )}
      </div>
    </motion.button>
  );
}
