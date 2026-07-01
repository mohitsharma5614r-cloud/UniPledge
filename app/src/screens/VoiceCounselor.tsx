import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, ShieldCheck, PhoneOff, Settings } from 'lucide-react';
import { chatWithVoiceCounselor } from '@/lib/gemini';

type CallState = 'idle' | 'listening' | 'thinking' | 'speaking';

export default function VoiceCounselor() {
  const [apiKey, setApiKey] = useState(() => import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('GEMINI_API_KEY') || '');
  const [callState, setCallState] = useState<CallState>('idle');
  const [transcript, setTranscript] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSpeech, setCurrentSpeech] = useState('');

  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesis>(window.speechSynthesis);

  useEffect(() => {
    if (apiKey) localStorage.setItem('GEMINI_API_KEY', apiKey);
  }, [apiKey]);

  useEffect(() => {
    // Setup Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US'; // Can be changed to en-IN or hi-IN later

      recognition.onstart = () => {
        setCallState('listening');
      };

      recognition.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptText = event.results[current][0].transcript;
        setCurrentSpeech(transcriptText);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        if (event.error !== 'no-speech') {
          setCallState('idle');
        }
      };

      recognition.onend = async () => {
        if (currentSpeech.trim().length > 0 && !isMuted) {
          await handleUserSpeech(currentSpeech);
        } else {
          setCallState('idle');
        }
        setCurrentSpeech('');
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      synthesisRef.current.cancel();
    };
  }, [currentSpeech, isMuted, apiKey, transcript]);

  const handleUserSpeech = async (text: string) => {
    if (!apiKey) {
      alert("Please configure your Gemini API Key in the settings.");
      setCallState('idle');
      return;
    }

    setCallState('thinking');
    const newTranscript = [...transcript, { role: 'user' as const, text }];
    setTranscript(newTranscript);

    try {
      // Format history for Gemini API
      const history = transcript.map(t => ({ role: t.role, parts: [{ text: t.text }] }));
      const response = await chatWithVoiceCounselor(apiKey, text, history);
      
      setTranscript([...newTranscript, { role: 'model', text: response }]);
      speakResponse(response);
    } catch (err: any) {
      console.error(err);
      setTranscript([...newTranscript, { role: 'model', text: "I'm having trouble connecting to the network right now." }]);
      setCallState('idle');
    }
  };

  const speakResponse = (text: string) => {
    if (!synthesisRef.current) return;
    
    synthesisRef.current.cancel(); // Cancel any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to find a premium female voice (Google UK/US Female if available)
    const voices = synthesisRef.current.getVoices();
    const premiumVoice = voices.find(v => v.name.includes('Google UK English Female') || v.name.includes('Google US English') || v.name.includes('Samantha') || v.name.includes('Victoria'));
    if (premiumVoice) utterance.voice = premiumVoice;

    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => setCallState('speaking');
    utterance.onend = () => setCallState('listening'); // Go back to listening after speaking
    
    synthesisRef.current.speak(utterance);
  };

  const toggleCall = () => {
    if (callState === 'idle') {
      // Start call (start listening)
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.error("Already started", e);
        }
      } else {
        alert("Your browser does not support Speech Recognition. Try Google Chrome.");
      }
    } else {
      // End call
      if (recognitionRef.current) recognitionRef.current.stop();
      synthesisRef.current.cancel();
      setCallState('idle');
      setCurrentSpeech('');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col relative overflow-hidden">
      {/* Settings Config (Hidden but accessible) */}
      <div className="absolute top-4 right-4 z-50 group">
        <div className="p-2 bg-zinc-900 rounded-full border border-zinc-800 opacity-30 hover:opacity-100 transition-opacity cursor-pointer">
          <Settings className="w-4 h-4 text-zinc-400" />
        </div>
        <div className="absolute top-full right-0 mt-2 w-64 bg-zinc-900 border border-zinc-800 p-4 rounded-xl hidden group-hover:block">
          <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 block">Gemini API Key</label>
          <input 
            type="password" 
            value={apiKey} 
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full bg-black border border-zinc-700 rounded-md p-2 text-xs text-white outline-none"
            placeholder="AI_zaSy..."
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[9px] font-serif uppercase tracking-[0.2em] mb-6 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> Secure Neural Connection
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-tight mb-2">Sarah</h1>
          <p className="text-xs font-serif italic text-zinc-500">Executive Ivy-League Counselor</p>
        </div>

        {/* The Animated Avatar */}
        <div className="relative mb-20 flex justify-center items-center">
          
          {/* Auras */}
          <AnimatePresence>
            {callState === 'listening' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1.2 }} exit={{ opacity: 0, scale: 0.8 }}
                transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
                className="absolute w-48 h-48 bg-emerald-500/20 rounded-full blur-2xl"
              />
            )}
            {callState === 'thinking' && (
              <motion.div 
                initial={{ opacity: 0, rotate: 0 }} animate={{ opacity: 1, rotate: 360 }} exit={{ opacity: 0 }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="absolute w-56 h-56 border-t-2 border-r-2 border-amber-500/30 rounded-full"
              />
            )}
            {callState === 'speaking' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1.1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ repeat: Infinity, duration: 0.5, repeatType: 'reverse' }}
                className="absolute w-52 h-52 bg-white/10 rounded-full blur-xl"
              />
            )}
          </AnimatePresence>

          {/* SVG Face Container */}
          <div className="relative w-40 h-40 bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center overflow-hidden shadow-2xl z-10">
            {/* Minimalist Face SVG */}
            <svg viewBox="0 0 100 100" className="w-24 h-24 text-white">
              {/* Left Eye */}
              <motion.rect 
                x="25" y="35" width="10" height="10" rx="5" fill="currentColor"
                animate={callState === 'listening' ? { height: [10, 2, 10], y: [35, 39, 35] } : { height: 10, y: 35 }}
                transition={callState === 'listening' ? { repeat: Infinity, duration: 4, times: [0, 0.1, 0.2], repeatDelay: Math.random() * 2 + 1 } : {}}
              />
              {/* Right Eye */}
              <motion.rect 
                x="65" y="35" width="10" height="10" rx="5" fill="currentColor"
                animate={callState === 'listening' ? { height: [10, 2, 10], y: [35, 39, 35] } : { height: 10, y: 35 }}
                transition={callState === 'listening' ? { repeat: Infinity, duration: 4, times: [0, 0.1, 0.2], repeatDelay: Math.random() * 2 + 1 } : {}}
              />
              {/* Mouth */}
              <motion.path 
                fill="currentColor"
                initial={{ d: "M 35 65 Q 50 65 65 65" }}
                animate={
                  callState === 'speaking' 
                  ? { d: ["M 35 65 Q 50 65 65 65", "M 35 65 Q 50 85 65 65", "M 35 65 Q 50 70 65 65", "M 35 65 Q 50 80 65 65"] } 
                  : callState === 'listening' 
                  ? { d: "M 35 65 Q 50 68 65 65" }
                  : { d: "M 35 65 Q 50 65 65 65" }
                }
                transition={callState === 'speaking' ? { repeat: Infinity, duration: 0.6 } : { duration: 0.3 }}
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Live Subtitles / Current Speech */}
        <div className="w-full max-w-lg h-24 flex items-center justify-center px-6">
          <AnimatePresence mode="wait">
            {callState === 'listening' && (
              <motion.p key="listening" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-zinc-500 font-serif italic text-center">
                {currentSpeech || "Listening..."}
              </motion.p>
            )}
            {callState === 'thinking' && (
              <motion.p key="thinking" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-amber-500 font-serif font-bold tracking-widest text-xs uppercase text-center">
                Analyzing cognitive paths...
              </motion.p>
            )}
            {callState === 'speaking' && (
              <motion.p key="speaking" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-white font-serif text-center text-lg leading-relaxed">
                {transcript[transcript.length - 1]?.text}
              </motion.p>
            )}
            {callState === 'idle' && (
              <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-zinc-600 font-serif text-sm text-center">
                Tap to initiate secure connection.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Control Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-8 flex justify-center items-center gap-6 bg-gradient-to-t from-black to-transparent z-50">
        {callState !== 'idle' && (
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-zinc-800 text-zinc-500' : 'bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800'}`}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        )}
        
        <button 
          onClick={toggleCall}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-2xl ${callState === 'idle' ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/50' : 'bg-red-600 hover:bg-red-500 text-white shadow-red-900/50'}`}
        >
          {callState === 'idle' ? <Volume2 className="w-8 h-8" /> : <PhoneOff className="w-8 h-8" />}
        </button>
      </div>

    </div>
  );
}
