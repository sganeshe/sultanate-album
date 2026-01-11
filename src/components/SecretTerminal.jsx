import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, Play, Pause, Unlock } from 'lucide-react';

// --- IMPORT LOCAL AUDIO ---
import secretAudio from '../audio/secret.mp3'; 

const SecretTerminal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); 
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // New state for real progress
  const inputRef = useRef(null);
  
  const audioRef = useRef(new Audio(secretAudio));

  // Focus input on open
  useEffect(() => {
    if (isOpen && status === 'idle' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, status]);

  // --- AUDIO EVENT LISTENERS (The Fix) ---
  useEffect(() => {
    const audio = audioRef.current;

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      audio.currentTime = 0;
    };

    const handleTimeUpdate = () => {
      if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        setProgress(percent);
      }
    };

    // Attach listeners
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      // Cleanup
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  // Handle Play/Pause
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Reset audio when closed
  useEffect(() => {
    if (!isOpen) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setProgress(0);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.toUpperCase() === 'RASIYA') {
      setStatus('decrypting');
      setTimeout(() => {
        setStatus('unlocked');
      }, 2000);
    } else {
      setStatus('error');
      setInput('');
      setTimeout(() => setStatus('idle'), 800);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg border-2 border-white bg-black p-6 relative shadow-[0_0_50px_rgba(255,255,255,0.1)] overflow-hidden">

            <div className="relative z-10 flex justify-between items-center mb-8 border-b border-white/20 pb-2">
              <div className="flex items-center gap-2 text-blood">
                <Terminal size={18} />
                <span className="font-mono text-xs tracking-widest">
                  {status === 'unlocked' ? 'SECURE CONNECTION' : 'MAINFRAME ACCESS'}
                </span>
              </div>
              <button onClick={onClose} className="text-white hover:text-blood">
                <X size={20} />
              </button>
            </div>

            {(status === 'idle' || status === 'error') && (
              <div className="relative z-10">
                <div className="font-mono text-sm space-y-2 mb-6 text-concrete">
                  <p>Target: SULTANATE_VAULT_01</p>
                  <p>Encryption: <span className="text-blood">AES-256</span></p>
                  <p className="text-white">Enter passcode to bypass firewall:</p>
                </div>

                <form onSubmit={handleSubmit} className="relative">
                  <span className="absolute left-0 top-2 text-blood font-bold">{'>'}</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className={`w-full bg-transparent border-b-2 ${status === 'error' ? 'border-blood text-blood' : 'border-white text-white'} pl-6 py-2 font-mono text-xl focus:outline-none uppercase placeholder:text-gray-700`}
                    placeholder="ENTER KEY..."
                    autoComplete="off"
                  />
                </form>

                {status === 'error' && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-blood font-mono text-xs mt-4 tracking-widest">
                    /// ACCESS DENIED ///
                  </motion.p>
                )}
              </div>
            )}

            {status === 'decrypting' && (
              <div className="relative z-10 font-mono text-xs text-blood space-y-1 h-32 flex flex-col justify-end">
                <p>Bypassing firewall...</p>
                <p>Brute-forcing hex key...</p>
                <p>Unlocking directory /music/demos...</p>
                <p className="animate-pulse text-white">ACCESS GRANTED</p>
              </div>
            )}

            {status === 'unlocked' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 text-center py-4"
              >
                <div className="flex justify-center mb-4">
                  <Unlock size={48} className="text-green-500" />
                </div>
                
                <h2 className="font-heading text-4xl text-white mb-2">FILE UNSEALED</h2>
                <p className="font-mono text-xs text-concrete mb-8 tracking-widest">LEAKED_DEMO_V3.WAV</p>

                <div className="border border-white/20 bg-white/5 p-6 rounded-lg flex items-center gap-6">
                   <button 
                      onClick={togglePlay}
                      className="w-16 h-16 rounded-full bg-blood text-white flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(220,38,38,0.5)]"
                   >
                      {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                   </button>
                   
                   <div className="flex-grow">
                      {/* Progress Bar Container */}
                      <div className="h-1 bg-white/20 w-full rounded-full overflow-hidden">
                         {/* Dynamic Progress Bar */}
                         <div 
                            style={{ width: `${progress}%` }}
                            className="h-full bg-green-500 transition-all duration-100 ease-linear" 
                         />
                      </div>
                      <div className="flex justify-between mt-2 font-mono text-[10px] text-concrete">
                        <span>{isPlaying ? "PLAYING..." : "PAUSED"}</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                   </div>
                </div>

                <p className="mt-8 text-[10px] text-red-500 font-mono animate-pulse">
                   DO NOT DISTRIBUTE /// EYES ONLY
                </p>
              </motion.div>
            )}

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SecretTerminal;