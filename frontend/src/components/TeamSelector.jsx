import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeamSelector({ label, teams, selected, onChange, disabledTeam }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedTeam = teams.find(t => t.id === selected);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="w-full flex-1 relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-slate-400 mb-2">{label}</label>
      
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full relative flex items-center bg-slate-800/50 border border-slate-600 rounded-xl p-4 text-left text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all hover:bg-slate-800"
      >
        {selectedTeam ? (
          <div className="flex items-center gap-3">
            <img 
              src={selectedTeam.logo} 
              alt={selectedTeam.id} 
              onError={(e) => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${selectedTeam.id}&background=random&color=fff&bold=true`; }}
              className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" 
            />
            <span className="font-semibold text-lg">{selectedTeam.name}</span>
          </div>
        ) : (
          <span className="text-slate-400 font-medium text-lg">Select a team...</span>
        )}
        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </button>

      {/* Dropdown List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-2 bg-slate-800 border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden glass mix-blend-normal"
          >
            <ul className="max-h-64 overflow-y-auto custom-scrollbar p-2">
              {teams.map(team => {
                const isDisabled = team.id === disabledTeam;
                const isSelected = team.id === selected;
                
                return (
                  <li
                    key={team.id}
                    onClick={() => {
                      if (!isDisabled) {
                        onChange(team.id);
                        setIsOpen(false);
                      }
                    }}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer ${
                      isDisabled 
                        ? 'opacity-40 cursor-not-allowed bg-slate-900/40' 
                        : isSelected 
                          ? 'bg-purple-600/20 text-white' 
                          : 'hover:bg-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <img 
                      src={team.logo} 
                      alt={team.id} 
                      onError={(e) => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${team.id}&background=random&color=fff&bold=true`; }}
                      className={`w-8 h-8 object-contain ${isDisabled ? 'grayscale' : ''}`} 
                    />
                    <span className="font-medium flex-1">{team.name} <span className="text-sm opacity-50 ml-1">({team.id})</span></span>
                    {isSelected && <Check className="w-5 h-5 text-purple-400" />}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
