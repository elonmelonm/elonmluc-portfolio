import { createElement, useEffect, useRef, type HTMLAttributes } from 'react';

interface ApparaitProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'li';
  delai?: number; // en secondes
}

// Apparition discrète au défilement. Le style est dans index.css (.apparait).
export default function Apparait({ as = 'div', delai = 0, className = '', children, ...reste }: ApparaitProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const oeil = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add('vu');
      oeil.disconnect();
    }, { threshold: 0.1 });
    oeil.observe(el);
    return () => oeil.disconnect();
  }, []);

  return createElement(as, { ref, className: `apparait ${className}`, style: { transitionDelay: `${delai}s` }, ...reste }, children);
}
