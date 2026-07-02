import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, Cpu, Network, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const INJECTION_STEPS = [
  "Establishing Secure Handshake with Admissions Server...",
  "Bypassing Standard Captcha Protocols...",
  "Injecting Encrypted Profile Data Packet...",
  "Translating Academic Metrics to Target Scale...",
  "Compiling & Formatting SOP Payload...",
  "Simulating Human Input Delay...",
  "Uploading Financial Capability Cryptosignature...",
  "Executing Final Form Submission..."
];

export default function AIAutoApplyEngine() {
  const [targetUni, setTargetUni] = useState('');
  const [engineState, setEngineState] = useState<'idle' | 'running' | 'success'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const startInjection = () => {
    if (!targetUni.trim()) {
      alert("Please designate a target university first.");
      return;
    }
    
    setEngineState('running');
    setLogs([]);
    setCurrentStep(0);
    setProgress(0);

    let stepIndex = 0;
    
    const interval = setInterval(() => {
      if (stepIndex < INJECTION_STEPS.length) {
        // Add step log
        setLogs(prev => [...prev, `> [SYS] ${INJECTION_STEPS[stepIndex]}`]);
        
        // Add random hex data logs for effect
        setTimeout(() => {
          setLogs(prev => [
            ...prev,
            `  ${Array.from({length: 6}, () => Math.random().toString(16).substr(2, 8).toUpperCase()).join(' ')}`,
            `  ${Array.from({length: 6}, () => Math.random().toString(16).substr(2, 8).toUpperCase()).join(' ')}`
          ]);
        }, 300);

        setCurrentStep(stepIndex);
        setProgress(((stepIndex + 1) / INJECTION_STEPS.length) * 100);
        stepIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setEngineState('success');
          setLogs(prev => [...prev, "> [SYS] INJECTION SUCCESSFUL. APPLICATION SUBMITTED."]);
        }, 1000);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono relative overflow-hidden flex flex-col">
      {/* Matrix Background Effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #00ff41 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Header Bar */}
      <div className="border-b border-[#00ff41]/20 p-4 flex items-center justify-between bg-black/80 backdrop-blur-md relative z-20">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="text-[#00ff41]/60 hover:text-[#00ff41] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            <span className="font-bold tracking-widest uppercase text-sm">God-Mode Auto-Injector</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-red-500 uppercase tracking-widest font-bold">Classified Tool</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row p-4 lg:p-8 gap-8 relative z-10 max-w-7xl mx-auto w-full">
        
        {/* Left Control Panel */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          
          {/* Target Config */}
          <div className="border border-[#00ff41]/30 p-6 bg-black/50 shadow-[0_0_30px_rgba(0,255,65,0.05)]">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#00ff41]/70 mb-4 border-b border-[#00ff41]/20 pb-2">Target Configuration</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-widest mb-2 text-[#00ff41]/60">Target University / System ID</label>
                <input 
                  type="text" 
                  disabled={engineState === 'running'}
                  value={targetUni}
                  onChange={(e) => setTargetUni(e.target.value)}
                  placeholder="e.g., Stanford_Admissions_Svr_01"
                  className="w-full bg-black border border-[#00ff41]/50 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all placeholder:text-[#00ff41]/20 disabled:opacity-50"
                />
              </div>
              
              <button 
                onClick={startInjection}
                disabled={engineState !== 'idle' || !targetUni}
                className="w-full py-4 border border-[#00ff41] text-black bg-[#00ff41] hover:bg-[#00ff41]/90 font-bold uppercase tracking-widest text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,255,65,0.3)] hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] flex items-center justify-center gap-2"
              >
                {engineState === 'idle' ? <><Cpu className="w-5 h-5" /> Initiate Inject</> : engineState === 'running' ? 'Injecting...' : 'Complete'}
              </button>
            </div>
          </div>

          {/* Neural Core Viz (Only visible when running) */}
          <AnimatePresence>
            {engineState === 'running' && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="border border-[#00ff41]/30 p-6 bg-black/50 flex flex-col items-center justify-center gap-4 py-12">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="relative w-32 h-32 flex items-center justify-center"
                >
                  <div className="absolute inset-0 border-[3px] border-t-[#00ff41] border-r-transparent border-b-[#00ff41] border-l-transparent rounded-full opacity-50" />
                  <motion.div animate={{ rotate: -720 }} transition={{ repeat: Infinity, duration: 8, ease: "linear" }} className="absolute inset-2 border-[2px] border-[#00ff41]/30 rounded-full border-dashed" />
                  <Network className="w-8 h-8 text-[#00ff41] animate-pulse" />
                </motion.div>
                <div className="text-xs uppercase tracking-widest text-center mt-4 text-[#00ff41]/80">
                  <p>Neural Threading Active</p>
                  <p className="opacity-50">Core Temp: 42°C</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Right Terminal Area */}
        <div className="w-full lg:w-2/3 border border-[#00ff41]/30 bg-black/80 flex flex-col relative shadow-[0_0_50px_rgba(0,255,65,0.05)]">
          
          {/* Terminal Header */}
          <div className="p-3 border-b border-[#00ff41]/30 bg-[#00ff41]/5 flex justify-between items-center">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <span className="text-[10px] uppercase tracking-widest opacity-50">root@unipledge-node-09:~</span>
          </div>

          {/* Terminal Output */}
          <div 
            ref={terminalRef}
            className="flex-1 p-6 overflow-y-auto font-mono text-sm leading-relaxed space-y-1 h-[400px] lg:h-auto"
          >
            <p className="opacity-50">UniPledge Kernel v9.4.1</p>
            <p className="opacity-50 mb-4">Awaiting target parameters...</p>
            
            {logs.map((log, i) => (
              <motion.p 
                key={i} 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className={log.includes('[SYS]') ? 'text-white font-bold mt-3 mb-1' : 'opacity-70 text-xs pl-4'}
              >
                {log}
              </motion.p>
            ))}

            {engineState === 'running' && (
              <motion.p 
                animate={{ opacity: [1, 0] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="mt-2 text-white"
              >
                _
              </motion.p>
            )}
          </div>

          {/* Progress Bar Footer */}
          <div className="p-4 border-t border-[#00ff41]/30 bg-black">
            <div className="flex justify-between text-[10px] uppercase tracking-widest mb-2 font-bold">
              <span>Overall Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#00ff41]/10 overflow-hidden">
              <motion.div 
                className="h-full bg-[#00ff41] shadow-[0_0_10px_#00ff41]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>

          {/* Success Overlay */}
          <AnimatePresence>
            {engineState === 'success' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-8 text-center"
              >
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-24 h-24 rounded-full bg-[#00ff41]/10 border-2 border-[#00ff41] flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(0,255,65,0.3)]"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#00ff41]" />
                </motion.div>
                
                <h2 className="text-3xl font-bold tracking-tight text-white mb-4 shadow-black drop-shadow-md">Payload Delivered</h2>
                <p className="text-[#00ff41]/80 max-w-md font-mono text-sm leading-relaxed mb-8 border border-[#00ff41]/20 p-4 bg-[#00ff41]/5">
                  Application successfully injected into <span className="text-white font-bold">{targetUni}</span> servers. All automated checks bypassed.
                </p>

                <button 
                  onClick={() => {
                    setEngineState('idle');
                    setTargetUni('');
                    setLogs([]);
                    setProgress(0);
                  }}
                  className="px-8 py-3 border border-[#00ff41]/50 text-[#00ff41] hover:bg-[#00ff41] hover:text-black uppercase tracking-widest text-xs font-bold transition-all"
                >
                  Reset Engine
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
