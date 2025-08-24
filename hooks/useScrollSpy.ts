
import { useState, useEffect, useRef } from 'react';

export const useScrollSpy = (ids: string[], options: IntersectionObserverInit = { rootMargin: '-30% 0px -70% 0px' }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const elements = ids.map(id => document.getElementById(id)).filter(el => el !== null);
    
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, options);

    elements.forEach(el => el && observer.current?.observe(el));

    return () => observer.current?.disconnect();
  }, [ids, options]);

  return activeId;
};
