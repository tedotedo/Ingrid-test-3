import React from 'react';
import { NavItem } from '../types';

interface NavigationProps {
  items: NavItem[];
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ items, currentView, onNavigate }) => {
  return (
    <nav className="w-full bg-black/80 backdrop-blur-sm text-white py-4 px-4 md:px-8 lg:px-12 flex flex-wrap justify-center md:justify-start gap-6 md:gap-8 z-20">
      {items.map((item) => (
        <button
          key={item.label}
          onClick={() => onNavigate(item.href)}
          className={`
            text-sm md:text-base tracking-wide transition-opacity duration-300
            ${currentView === item.href ? 'opacity-100 font-normal border-b border-white pb-0.5' : 'opacity-70 hover:opacity-100'}
          `}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};