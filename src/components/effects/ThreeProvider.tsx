'use client';

import { createContext, useContext, useEffect, useState } from 'react';

interface ThreeContextValue {
  isWebGLSupported: boolean;
  isThreeInitialized: boolean;
}

const ThreeContext = createContext<ThreeContextValue>({
  isWebGLSupported: false,
  isThreeInitialized: false,
});

export function ThreeProvider({ children }: { children: React.ReactNode }) {
  const [isWebGLSupported, setIsWebGLSupported] = useState<boolean>(false);
  const [isThreeInitialized, setIsThreeInitialized] = useState<boolean>(false);

  useEffect(() => {
    // Éviter de bloquer le thread principal sur mobile ou en mode économie de données
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (window.innerWidth < 768 || nav.connection?.saveData) {
      return;
    }

    const canvas = document.createElement('canvas');
    const webgl =
      !!canvas.getContext('webgl') || !!canvas.getContext('webgl2');
    setIsWebGLSupported(webgl);

    if (!webgl) return;

    const init = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(() => setIsThreeInitialized(true), {
          timeout: 1800,
        });
      } else {
        timer = window.setTimeout(() => setIsThreeInitialized(true), 1200);
      }
    };

    let idleId: number | undefined;
    let timer: number | undefined;

    if (document.readyState === 'complete') {
      timer = window.setTimeout(init, 600);
    } else {
      window.addEventListener('load', init, { once: true });
    }

    return () => {
      window.removeEventListener('load', init);
      if (timer !== undefined) window.clearTimeout(timer);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
    };
  }, []);

  return (
    <ThreeContext.Provider value={{ isWebGLSupported, isThreeInitialized }}>
      {children}
    </ThreeContext.Provider>
  );
}

export function useThreeContext() {
  return useContext(ThreeContext);
}
