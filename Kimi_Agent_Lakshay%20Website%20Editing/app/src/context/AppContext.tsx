import React, { createContext, useContext, useState, useCallback } from 'react';

interface AppState {
  isLoading: boolean;
  isReady: boolean;
  isMobileMenuOpen: boolean;
  isVideoModalOpen: boolean;
  setIsLoading: (v: boolean) => void;
  setIsReady: (v: boolean) => void;
  setIsMobileMenuOpen: (v: boolean) => void;
  setIsVideoModalOpen: (v: boolean) => void;
  cursorState: 'default' | 'interactive' | 'text';
  setCursorState: (s: 'default' | 'interactive' | 'text') => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'interactive' | 'text'>('default');

  const handleSetIsReady = useCallback((v: boolean) => {
    setIsReady(v);
    if (v) setIsLoading(false);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isLoading,
        isReady,
        isMobileMenuOpen,
        isVideoModalOpen,
        setIsLoading,
        setIsReady: handleSetIsReady,
        setIsMobileMenuOpen,
        setIsVideoModalOpen,
        cursorState,
        setCursorState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
