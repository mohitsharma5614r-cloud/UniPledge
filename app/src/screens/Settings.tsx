import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Bell, Shield, CreditCard, Globe, 
  Moon, Sun, Smartphone, Mail, Key, 
  ChevronRight, Sparkles, Check
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';

const container: any = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const item: any = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } } };

export default function Settings() {
  const { isUnlocked } = useUnlock();
  const { userProfile, updateProfile } = useAppStore();
  const [activeTab, setActiveTab] = useState('account');
  const [theme, setTheme] = useState('dark');
  const [emailNotifs, setEmailNotifs] = useState(true);

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 pb-24" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-6xl mx-auto">
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-display font-bold" style={{ color: 'var(--text-primary)' }}>Settings</h1>
          <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>Manage your account preferences and configurations.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white/50 dark:bg-black/20 p-4 rounded-3xl border backdrop-blur-sm sticky top-24" style={{ borderColor: 'var(--border)' }}>
              <nav className="flex flex-col gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all text-sm font-medium ${
                      activeTab === tab.id 
                        ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400' 
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white/50 dark:bg-black/20 p-6 md:p-8 rounded-3xl border backdrop-blur-sm min-h-[500px]" 
              style={{ borderColor: 'var(--border)' }}
            >
              
              {activeTab === 'account' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Profile Information</h2>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>Update your personal details here.</p>
                    
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden border">
                          <img src={userProfile.avatar} alt="Avatar" className="w-full h-full object-cover bg-white" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="px-4 py-2 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 transition-colors cursor-pointer text-center">
                            Upload Custom Photo
                            <input 
                              type="file" 
                              className="hidden" 
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const url = URL.createObjectURL(file);
                                  updateProfile({ avatar: url });
                                }
                              }}
                            />
                          </label>
                          <button 
                            onClick={() => updateProfile({ avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=f3f4f6' })}
                            className="px-4 py-2 border rounded-xl text-sm font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" 
                            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                          >
                            Reset to Default
                          </button>
                        </div>
                      </div>
                      
                      <div className="pt-4">
                        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>Or choose a preset</p>
                        <div className="flex flex-wrap gap-3">
                          {[
                            'https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=f3f4f6',
                            'https://api.dicebear.com/7.x/adventurer/svg?seed=Mimi&backgroundColor=b6e3f4',
                            'https://api.dicebear.com/7.x/micah/svg?seed=Leo&backgroundColor=ffd5dc',
                            'https://api.dicebear.com/7.x/bottts/svg?seed=Robot&backgroundColor=c0aede',
                            'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara&backgroundColor=d1d4f9'
                          ].map((presetUrl, idx) => (
                            <button 
                              key={idx}
                              onClick={() => updateProfile({ avatar: presetUrl })}
                              className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-transform hover:scale-110 ${userProfile.avatar === presetUrl ? 'border-purple-500 shadow-md' : 'border-transparent'}`}
                            >
                              <img src={presetUrl} alt="Preset" className="w-full h-full object-cover bg-white" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                          <input type="text" defaultValue="Mohit" className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border rounded-xl text-sm outline-none focus:border-purple-500 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                          <input type="email" defaultValue="mohit@example.com" className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border rounded-xl text-sm outline-none focus:border-purple-500 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                    <button className="px-6 py-3 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 transition-colors">Save Changes</button>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Notification Preferences</h2>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>Choose what we should notify you about.</p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-2xl border bg-white dark:bg-zinc-900/50" style={{ borderColor: 'var(--border)' }}>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                            <Mail className="w-5 h-5 text-purple-500" />
                          </div>
                          <div>
                            <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Email Notifications</p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Updates on applications and scholarships</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setEmailNotifs(!emailNotifs)}
                          className={`w-12 h-6 rounded-full transition-colors relative ${emailNotifs ? 'bg-purple-500' : 'bg-zinc-300 dark:bg-zinc-700'}`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${emailNotifs ? 'translate-x-7' : 'translate-x-1'}`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-2xl border bg-white dark:bg-zinc-900/50" style={{ borderColor: 'var(--border)' }}>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                            <Smartphone className="w-5 h-5 text-blue-500" />
                          </div>
                          <div>
                            <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Push Notifications</p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Instant alerts on your device</p>
                          </div>
                        </div>
                        <button className="w-12 h-6 rounded-full bg-zinc-300 dark:bg-zinc-700 transition-colors relative">
                          <div className="w-4 h-4 rounded-full bg-white absolute top-1 translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'billing' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Billing & Plan</h2>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>Manage your subscription and payment methods.</p>
                    
                    <div className="p-6 rounded-2xl border relative overflow-hidden" style={{ borderColor: 'var(--border)', backgroundColor: isUnlocked ? 'rgba(107,70,193,0.05)' : 'var(--surface)' }}>
                      {isUnlocked && <div className="absolute top-0 right-0 p-32 bg-purple-500 blur-[100px] opacity-20 pointer-events-none" />}
                      
                      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3" 
                            style={{ backgroundColor: isUnlocked ? 'rgba(107,70,193,0.1)' : 'var(--surface-secondary)', color: isUnlocked ? '#9333ea' : 'var(--text-secondary)' }}>
                            {isUnlocked ? <><Sparkles className="w-3.5 h-3.5" /> PRO Plan</> : 'Free Plan'}
                          </div>
                          <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{isUnlocked ? 'Lifetime Access' : 'Basic Features'}</h3>
                          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {isUnlocked ? 'You have unlocked all premium features.' : 'Upgrade to PRO to unlock AI Consultant and Elite Mentors.'}
                          </p>
                        </div>
                        
                        {!isUnlocked && (
                          <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold text-sm whitespace-nowrap hover:shadow-lg hover:shadow-purple-500/25 transition-all">
                            Upgrade to PRO
                          </button>
                        )}
                      </div>
                    </div>
                    
                    {isUnlocked && (
                      <div className="mt-8">
                        <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--text-tertiary)' }}>Payment History</h3>
                        <div className="border rounded-xl divide-y" style={{ borderColor: 'var(--border)', borderBottomColor: 'var(--border)' }}>
                          <div className="p-4 flex justify-between items-center bg-white dark:bg-zinc-900/50 rounded-t-xl">
                            <div>
                              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>PRO Lifetime Unlock</p>
                              <p className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>June 12, 2026</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-emerald-500">₹299</p>
                              <p className="text-xs mt-0.5 flex items-center gap-1 text-emerald-500"><Check className="w-3 h-3" /> Paid</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Placeholder for other tabs */}
              {(activeTab === 'security' || activeTab === 'preferences') && (
                <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
                    <Shield className="w-8 h-8 text-zinc-400" />
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Coming Soon</h3>
                  <p className="text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>This section is currently under development and will be available in the next update.</p>
                </div>
              )}
              
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
