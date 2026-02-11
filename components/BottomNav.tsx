
import React from 'react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-background-dark/90 backdrop-blur-xl border-t border-white/5 flex justify-around items-center px-4 pb-4 z-50">
      <NavItem 
        icon="account_tree" 
        label="Tree" 
        isActive={activeTab === 'tree'} 
        onClick={() => onTabChange('tree')} 
      />
      <NavItem 
        icon="travel_explore" 
        label="Search" 
        isActive={activeTab === 'search'} 
        onClick={() => onTabChange('search')} 
      />
      <NavItem 
        icon="auto_stories" 
        label="Vault" 
        isActive={activeTab === 'vault'} 
        onClick={() => onTabChange('vault')} 
        hasNotification
      />
      <NavItem 
        icon="person" 
        label="Profile" 
        isActive={activeTab === 'profile'} 
        onClick={() => onTabChange('profile')} 
      />
    </nav>
  );
};

interface NavItemProps {
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
  hasNotification?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick, hasNotification }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center transition-all duration-300 w-16 relative ${isActive ? 'text-primary' : 'text-slate-500'}`}
  >
    <span className={`material-icons-round text-[26px] mb-1 ${isActive ? 'scale-110' : 'scale-100'}`}>{icon}</span>
    <span className="text-[10px] font-bold tracking-tight uppercase">{label}</span>
    {isActive && <div className="absolute -bottom-2 w-1.5 h-1.5 bg-primary rounded-full shadow-glow-primary"></div>}
    {hasNotification && !isActive && <div className="absolute top-1 right-3 w-2 h-2 bg-red-500 rounded-full border border-background-dark"></div>}
  </button>
);

export default BottomNav;
