import React, { createContext, useContext, useState, useEffect } from 'react';

interface UnlockContextType {
  isUnlocked: boolean;
  unlockSecrets: () => void;
  showUnlockModal: boolean;
  setShowUnlockModal: (show: boolean) => void;
}

const UnlockContext = createContext<UnlockContextType | undefined>(undefined);

export function UnlockProvider({ children }: { children: React.ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('yc_secrets_unlocked');
    if (saved === 'true') {
      setIsUnlocked(true);
    }
  }, []);

  const unlockSecrets = () => {
    setIsUnlocked(true);
    localStorage.setItem('yc_secrets_unlocked', 'true');
    setShowUnlockModal(false);
  };

  return (
    <UnlockContext.Provider value={{ isUnlocked, unlockSecrets, showUnlockModal, setShowUnlockModal }}>
      {children}
    </UnlockContext.Provider>
  );
}

export function useUnlock() {
  const context = useContext(UnlockContext);
  if (context === undefined) {
    throw new Error('useUnlock must be used within an UnlockProvider');
  }
  return context;
}
