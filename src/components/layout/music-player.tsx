'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music, Disc3 } from 'lucide-react';

export function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [showVolume, setShowVolume] = useState(false);
  
  // Use refs to store audio context and nodes
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const gainRef2 = useRef<GainNode | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const oscRef2 = useRef<OscillatorNode | null>(null);
  const initializedRef = useRef(false);

  // Initialize audio context on first interaction
  const initAudio = useCallback(() => {
    if (initializedRef.current) return;
    
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    // Create first oscillator (low ambient drone)
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(228, ctx.currentTime + 4);
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, ctx.currentTime);
    
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume * 0.25, ctx.currentTime + 2);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    
    oscRef.current = osc;
    gainRef.current = gain;

    // Create second oscillator (higher harmonic)
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(330, ctx.currentTime);
    osc2.frequency.linearRampToValueAtTime(335, ctx.currentTime + 6);
    
    const gain2 = ctx.createGain();
    gain2.gain.setValueAtTime(0, ctx.currentTime);
    gain2.gain.linearRampToValueAtTime(volume * 0.08, ctx.currentTime + 3);
    
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start();
    
    oscRef2.current = osc2;
    gainRef2.current = gain2;

    initializedRef.current = true;
  }, [volume]);

  // Handle play/pause
  useEffect(() => {
    if (!initializedRef.current) return;
    
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    const gain2 = gainRef2.current;
    
    if (!ctx || !gain || !gain2) return;

    const now = ctx.currentTime;
    
    if (isPlaying) {
      gain.gain.linearRampToValueAtTime(volume * 0.25, now + 0.5);
      gain2.gain.linearRampToValueAtTime(volume * 0.08, now + 0.5);
    } else {
      gain.gain.linearRampToValueAtTime(0, now + 0.3);
      gain2.gain.linearRampToValueAtTime(0, now + 0.3);
    }
  }, [isPlaying, volume]);

  // Handle volume changes
  useEffect(() => {
    if (!initializedRef.current) return;
    
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    const gain2 = gainRef2.current;
    
    if (!ctx || !gain || !gain2) return;

    const now = ctx.currentTime;
    const targetVol = isMuted ? 0 : volume;
    
    gain.gain.linearRampToValueAtTime(targetVol * 0.25, now + 0.1);
    gain2.gain.linearRampToValueAtTime(targetVol * 0.08, now + 0.1);
  }, [volume, isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      try { oscRef.current?.stop(); } catch {}
      try { oscRef.current?.disconnect(); } catch {}
      try { oscRef2.current?.stop(); } catch {}
      try { oscRef2.current?.disconnect(); } catch {}
      try { gainRef.current?.disconnect(); } catch {}
      try { gainRef2.current?.disconnect(); } catch {}
      try { ctxRef.current?.close(); } catch {}
    };
  }, []);

  const togglePlay = () => {
    if (!initializedRef.current) {
      initAudio();
    }
    setIsPlaying(prev => !prev);
  };

  return (
    <>
      {/* Floating Music Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-luxury-900 text-white flex items-center justify-center shadow-luxury hover:bg-brand-600 transition-colors duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        aria-label="Toggle music player"
      >
        {isOpen && isPlaying ? (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}>
            <Disc3 className="w-5 h-5" />
          </motion.div>
        ) : (
          <Music className="w-5 h-5" />
        )}
      </motion.button>

      {/* Music Player Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
            className="fixed bottom-20 left-6 z-50 w-72 bg-white/95 backdrop-blur-xl border border-luxury-100 shadow-luxury-xl p-5"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-luxury-100">
              <motion.div 
                className="w-8 h-8 bg-luxury-900 flex items-center justify-center"
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={isPlaying ? { repeat: Infinity, duration: 4, ease: 'linear' } : {}}
              >
                <Disc3 className="w-4 h-4 text-white" />
              </motion.div>
              <div>
                <p className="text-xs font-medium text-luxury-900">Hüfel Ambient</p>
                <p className="text-[10px] text-luxury-400">Luxury Soundscape</p>
              </div>
            </div>

            {/* Waveform visualization */}
            <div className="flex items-end justify-center gap-[3px] mb-5 h-12">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-[3px] rounded-full ${isPlaying ? 'bg-brand-500' : 'bg-luxury-200'}`}
                  animate={isPlaying ? {
                    height: [6, 28 - Math.random() * 16, 6],
                    transition: { repeat: Infinity, duration: 0.6 + Math.random() * 0.4, delay: i * 0.05 }
                  } : { height: 6 }}
                />
              ))}
            </div>

            {/* Track info */}
            <p className="text-[10px] text-luxury-400 text-center mb-4 tracking-wider uppercase">
              {isPlaying ? 'Now Playing' : 'Paused'}
            </p>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={togglePlay}
                className="w-10 h-10 bg-luxury-900 text-white flex items-center justify-center hover:bg-brand-600 transition-colors"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowVolume(!showVolume)}
                  className="w-8 h-8 text-luxury-500 hover:text-luxury-900 transition-colors flex items-center justify-center"
                  aria-label="Volume"
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {showVolume && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 80 }}
                      exit={{ opacity: 0, width: 0 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-luxury-50 border border-luxury-100 p-2"
                    >
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setVolume(val);
                          setIsMuted(val === 0);
                        }}
                        className="w-20 h-1 accent-luxury-900 cursor-pointer"
                        aria-label="Volume slider"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <p className="text-[9px] text-luxury-300 text-center mt-4 pt-3 border-t border-luxury-100">
              Ambient generative music · No copyright
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
