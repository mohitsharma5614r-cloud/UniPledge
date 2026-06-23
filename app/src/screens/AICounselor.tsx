import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, Sparkles, GraduationCap } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const suggestedPrompts = [
  'Can I get Padua with 60% PCM?',
  'Best scholarships for CS in Italy?',
  'What docs do I need for visa?',
  'Compare Polito vs Milan',
];

const aiResponses: Record<string, string> = {
  'padua': 'Based on your profile (75% in 12th, IELTS 7.0), you have a **strong chance** at University of Padua for Computer Science. Their acceptance rate is 45% and they value practical experience. Your IELTS score exceeds their minimum requirement of 6.5.',
  'scholarship': 'With your academic profile, you qualify for these top scholarships:\n\n1. **DSU Toscana** - €6,000/yr (87% match)\n2. **Veneto Scholarship** - €5,200/yr (78% match)\n3. **Lazio Disco** - €4,500/yr (82% match)\n\nApply before September deadlines!',
  'visa': 'For an Italian student visa, you need:\n\n1. **Acceptance letter** from university\n2. **Financial proof** - €6,000+ in bank account\n3. **Travel insurance** - €30,000 minimum coverage\n4. **Accommodation proof**\n5. **Passport** valid for 6+ months\n\nProcessing time: 4-6 weeks. Book your appointment early!',
  'compare': '**Politecnico di Torino vs University of Milan:**\n\n| | Polito | Milan |\n|---|---|---|\n| Ranking | #2 | #3 |\n| Tuition | €2,800 | €3,500 |\n| Acceptance | 55% | 50% |\n| Strength | Engineering | Business/Design |\n| Location | Turin | Milan |\n\nFor CS: **Polito** has better industry connections.',
};

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('padua') || lower.includes('60%') || lower.includes('pcm')) return aiResponses['padua'];
  if (lower.includes('scholarship') || lower.includes('funding') || lower.includes('money')) return aiResponses['scholarship'];
  if (lower.includes('visa') || lower.includes('document') || lower.includes('docs')) return aiResponses['visa'];
  if (lower.includes('compare') || lower.includes('vs') || lower.includes('versus') || lower.includes('polito') || lower.includes('milan')) return aiResponses['compare'];
  return "That's a great question! Based on your profile (75% in 12th, IELTS 7.0, budget ₹10L), I'd recommend focusing on Italian universities like Padua, Polito, and Sapienza. They're affordable, have great CS programs, and offer scholarships. Would you like me to compare specific universities or check your eligibility for scholarships?";
}

export default function AICounselor() {
  const { chatMessages, sendMessage, showSuggestions, setShowSuggestions } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }); }, [chatMessages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { id: `u-${Date.now()}`, sender: 'user' as const, text: input, timestamp: 'Just now' };
    sendMessage(userMsg);
    setInput('');
    setShowSuggestions(false);
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(userMsg.text);
      sendMessage({ id: `a-${Date.now()}`, sender: 'ai', text: response, timestamp: 'Just now' });
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: 'var(--canvas)', paddingTop: '64px' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="w-9 h-9 rounded-full gradient-purple flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>AI Counselor</h3>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Suggested Prompts */}
        <AnimatePresence>
          {showSuggestions && (
            <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
              {suggestedPrompts.map((prompt, i) => (
                <button key={i} onClick={() => { setInput(prompt); }}
                  className="px-4 py-2 rounded-full text-xs border whitespace-nowrap flex-shrink-0 transition-colors hover:border-[var(--primary-color)]"
                  style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                  {prompt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {chatMessages.map((msg) => (
          <motion.div key={msg.id} initial={{ opacity: 0, x: msg.sender === 'user' ? 40 : -40 }} animate={{ opacity: 1, x: 0 }} className={`flex gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-full gradient-purple flex items-center justify-center flex-shrink-0 mt-1">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
            )}
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.sender === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
              style={msg.sender === 'user' ? { backgroundColor: 'var(--primary-color)', color: 'white' } : { backgroundColor: 'var(--surface)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <p className="text-sm whitespace-pre-line" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
            </div>
          </motion.div>
        ))}

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-2">
              <div className="w-7 h-7 rounded-full gradient-purple flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1" style={{ backgroundColor: 'var(--surface)' }}>
                {[0, 1, 2].map((i) => (
                  <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }}
                    className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--text-tertiary)' }} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full transition-colors hover:bg-[var(--surface-secondary)] flex-shrink-0">
            <Paperclip className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything about your study abroad journey..."
            className="flex-1 px-4 py-2.5 rounded-full text-sm outline-none"
            style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-primary)' }}
          />
          <button onClick={handleSend} className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform active:scale-95"
            style={{ backgroundColor: 'var(--primary-color)' }}>
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
