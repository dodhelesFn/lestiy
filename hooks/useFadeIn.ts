
import { useState, useEffect, useRef } from 'react';

export const useFadeIn = (options: IntersectionObserverInit = { threshold: 0.2 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [options]);

  const refCallback = <T extends HTMLElement,>(node: T | null) => {
    elementRef.current = node;
  };
  
  return [refCallback, isVisible] as const;
};
