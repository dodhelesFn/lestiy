
import React from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';

interface NavLink {
  id: string;
  label: string;
}

interface NavigationProps {
  links: NavLink[];
}

const Navigation: React.FC<NavigationProps> = ({ links }) => {
  const activeId = useScrollSpy(links.map(link => link.id));

  return (
    <nav className="sticky top-0 z-50 flex justify-center py-4 bg-brand-dark/70 backdrop-blur-lg border-b border-white/10">
      <div className="flex items-center gap-8">
        {links.map(link => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`relative text-lg font-medium transition-colors duration-300 ${
              activeId === link.id ? 'text-brand-accent2' : 'text-brand-light hover:text-brand-accent2'
            }`}
          >
            {link.label}
            {activeId === link.id && (
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-accent2 rounded-full"></span>
            )}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
