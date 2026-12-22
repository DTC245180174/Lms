import { useEffect } from 'react';

let activeLocks = 0;

export function useBodyScrollLock(isOpen) {
  useEffect(() => {
    if (!isOpen) return;

    activeLocks += 1;
    if (activeLocks === 1) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--scrollbar-width', `${Math.max(0, scrollbarWidth)}px`);
      document.body.classList.add('modal-open');
    }

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        document.body.classList.remove('modal-open');
        document.documentElement.style.removeProperty('--scrollbar-width');
      }
    };
  }, [isOpen]);
}

export default useBodyScrollLock;
