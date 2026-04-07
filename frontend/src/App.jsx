import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy } from 'lucide-react';
import TeamSelector from './components/TeamSelector';
import PredictButton from './components/PredictButton';
import ResultCard from './components/ResultCard';
import { predictMatch } from './utils/api';

export const TEAMS = [
  { id: 'CSK', name: 'Chennai Super Kings', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/Chennai_Super_Kings_Logo.svg/1200px-Chennai_Super_Kings_Logo.svg.png' },
  { id: 'MI', name: 'Mumbai Indians', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/cd/Mumbai_Indians_Logo.svg/1200px-Mumbai_Indians_Logo.svg.png' },
  { id: 'RCB', name: 'Royal Challengers Bengaluru', logo: 'https://assets.ccbp.in/frontend/react-js/rcb-logo-img.png' },
  { id: 'KKR', name: 'Kolkata Knight Riders', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Kolkata_Knight_Riders_Logo.svg/1200px-Kolkata_Knight_Riders_Logo.svg.png' },
  { id: 'SRH', name: 'Sunrisers Hyderabad', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/81/Sunrisers_Hyderabad.svg/1200px-Sunrisers_Hyderabad.svg.png' },
  { id: 'RR', name: 'Rajasthan Royals', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Rajasthan_Royals_Logo.svg/1200px-Rajasthan_Royals_Logo.svg.png' },
  { id: 'DC', name: 'Delhi Capitals', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f5/Delhi_Capitals_Logo.svg/1200px-Delhi_Capitals_Logo.svg.png' },
  { id: 'PBKS', name: 'Punjab Kings', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/Punjab_Kings_Logo.svg/1200px-Punjab_Kings_Logo.svg.png' },
  { id: 'GT', name: 'Gujarat Titans', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/01/Gujarat_Titans_Logo.svg/1200px-Gujarat_Titans_Logo.svg.png' },
  { id: 'LSG', name: 'Lucknow Super Giants', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/Lucknow_Super_Giants_IPL_Logo.svg/1200px-Lucknow_Super_Giants_IPL_Logo.svg.png' }
];

function App() {
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handlePredict = async () => {
    if (!teamA || !teamB) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    // Artificial delay to show loading animation
    await new Promise(resolve => setTimeout(resolve, 1200));

    try {
      const data = await predictMatch(teamA, teamB);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setTeamA('');
    setTeamB('');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-purple-500/30 overflow-x-hidden flex flex-col relative">
      {/* Background blobs for modern glassmorphism effect */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-700/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-700/20 blur-[120px] pointer-events-none" />
      
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-12 z-10 flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-2 mb-6 rounded-full bg-white/10 border border-slate-700">
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/8/84/Indian_Premier_League_Official_Logo.svg/1200px-Indian_Premier_League_Official_Logo.svg.png" alt="IPL Logo" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            IPL <span className="text-transparent bg-gradient-to-r from-purple-400 to-blue-400 text-gradient">2026</span> Predictor
          </h1>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            Advanced AI prediction model crunching historical data, head-to-head records, and venue performance.
          </p>
        </motion.div>

        <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="selection-mode"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.4 }}
                className="w-full flex flex-col items-center space-y-8"
              >
                <div className="w-full glass shadow-2xl rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 justify-between border-slate-700/50">
                  <TeamSelector 
                    label="Team 1" 
                    teams={TEAMS} 
                    selected={teamA} 
                    onChange={setTeamA} 
                    disabledTeam={teamB}
                  />
                  
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-800 border border-slate-600 font-bold text-slate-300 z-10">
                    VS
                  </div>
                  
                  <TeamSelector 
                    label="Team 2" 
                    teams={TEAMS} 
                    selected={teamB} 
                    onChange={setTeamB}
                    disabledTeam={teamA} 
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-red-400 bg-red-400/10 px-4 py-2 rounded-lg"
                  >
                    {error}
                  </motion.div>
                )}

                <PredictButton 
                  onClick={handlePredict} 
                  disabled={!teamA || !teamB || loading} 
                  loading={loading} 
                />
              </motion.div>
            ) : (
              <motion.div
                key="result-mode"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
              >
                <ResultCard result={result} onReset={handleReset} teams={TEAMS} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      
      <footer className="py-6 text-center text-slate-500 text-sm z-10">
        <p>Predictions are purely algorithmic and based on dummy dataset for simulation purposes.</p>
      </footer>
    </div>
  );
}

export default App;
