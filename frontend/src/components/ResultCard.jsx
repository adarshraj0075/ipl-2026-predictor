import { motion } from 'framer-motion';
import { Target, Shield, ArrowRightCircle, Sparkles, UserCircle2, Trophy } from 'lucide-react';
import { PLAYER_IMAGES } from '../utils/playerImages';


const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.4 } }
};

export default function ResultCard({ result, onReset, teams }) {
  if (!result) return null;

  // Find winner team config to retrieve the logo
  const winnerTeam = teams.find(t => t.name === result.winner);

  return (
    <div className="w-full flex-col flex items-center relative">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="glass w-full rounded-[2rem] p-8 md:p-12 shadow-2xl border-slate-700/50 overflow-hidden relative"
      >
        {/* Glow effect for winner */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-40 bg-purple-500/20 blur-[80px] z-0 pointer-events-none" />
        
        <motion.div variants={itemVariants} className="text-center mb-10 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center justify-center space-x-2 text-purple-400 font-semibold uppercase tracking-widest text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Predicted Winner</span>
            <Sparkles className="w-4 h-4" />
          </div>

          {winnerTeam && (
            <motion.div 
              animate={{ scale: [1, 1.05, 1], filter: ['drop-shadow(0 0 10px rgba(139, 92, 246, 0.3))', 'drop-shadow(0 0 25px rgba(139, 92, 246, 0.6))', 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.3))'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="mb-6 relative"
            >
              <img 
                src={winnerTeam.logo} 
                alt={winnerTeam.name} 
                onError={(e) => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${winnerTeam.id}&background=random&color=fff&bold=true&size=300`; }}
                className="w-32 h-32 md:w-40 md:h-40 object-contain" 
              />
            </motion.div>
          )}

          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-b from-white to-slate-400 text-transparent bg-clip-text pb-2">
            {result.winner}
          </h2>
          <p className="text-slate-400 mt-4 text-base md:text-lg italic max-w-lg mx-auto leading-relaxed">
            "{result.reasoning}"
          </p>
        </motion.div>

        {/* Win Probability Bar */}
        <motion.div variants={itemVariants} className="mb-12 relative z-10 max-w-lg mx-auto w-full">
          <div className="flex justify-between text-sm mb-3 font-medium">
            <span className="text-slate-300 uppercase tracking-widest text-xs">Win Probability</span>
            <span className="text-purple-400 font-bold text-lg">{result.winProbability}</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden shadow-inner">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: result.winProbability }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
            />
          </div>
        </motion.div>

        {/* Dynamic Player Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <PlayerCard 
            role="Top Batsman" 
            name={result.topBatsman} 
            icon={<Target className="w-4 h-4" />} 
          />
          <PlayerCard 
            role="Top Bowler" 
            name={result.topBowler} 
            icon={<Shield className="w-4 h-4" />} 
          />
          <PlayerCard 
            role="Man of the Match" 
            name={result.manOfMatch} 
            icon={<Trophy className="w-4 h-4 text-yellow-400" />} 
            highlight
          />
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        onClick={onReset}
        className="mt-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors group px-6 py-3 rounded-full hover:bg-slate-800/50"
      >
        <span>Predict another match</span>
        <ArrowRightCircle className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </div>
  );
}

function PlayerCard({ role, name, icon, highlight }) {
  // Check if we have a real player's image, else fallback
  const realImage = PLAYER_IMAGES[name];
  const avatarUrl = realImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=200&bold=true`;

  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`p-6 rounded-3xl flex flex-col items-center text-center border relative overflow-hidden group ${
        highlight 
          ? 'bg-gradient-to-b from-purple-900/40 to-slate-900/80 border-purple-500/50 shadow-[0_0_30px_rgba(139,92,246,0.15)]' 
          : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60'
      }`}
    >
      {highlight && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500" />}
      
      <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-5">
        {icon}
        <span>{role}</span>
      </div>
      
      <div className="relative mb-4">
        <div className={`w-20 h-20 rounded-full p-1 ${highlight ? 'bg-gradient-to-br from-purple-500 to-blue-500' : 'bg-slate-700'}`}>
          <img 
            src={avatarUrl} 
            alt={name} 
            className="w-full h-full rounded-full object-cover border-2 border-slate-900"
          />
        </div>
        {highlight && (
          <div className="absolute -bottom-2 -root right-0 bg-yellow-500 rounded-full p-1.5 shadow-lg border-2 border-slate-900">
            <Trophy className="w-3 h-3 text-slate-900" />
          </div>
        )}
      </div>
      
      <div className="text-white font-bold text-lg mb-1">{name}</div>
      <div className="text-slate-400 text-sm">{role.replace('Top', 'Star')}</div>
    </motion.div>
  );
}
