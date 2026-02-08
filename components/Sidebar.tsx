
import React, { useState } from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: ViewType.DASHBOARD, label: 'File Hub', icon: '📁' },
    { id: ViewType.GUIDE, label: 'Deployment Guide', icon: '🚀' },
    { id: ViewType.README, label: 'README.md', icon: '📝' },
  ];

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setIsOpen(false);
  };

  return (
    <aside className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 flex flex-col sticky top-0 md:h-screen z-50">
      {/* Mobile Header */}
      <div className="flex items-center justify-between p-4 md:p-6 border-b md:border-b-0 border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-lg md:text-xl font-bold">
            S
          </div>
          <div>
            <h1 className="font-bold text-slate-900 leading-tight text-sm md:text-base">Smile IT</h1>
            <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider font-semibold">Files Hub</p>
          </div>
        </div>
        
        {/* Hamburger Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className={`
        ${isOpen ? 'flex' : 'hidden'} 
        md:flex flex-col p-4 md:p-6 bg-white md:bg-transparent absolute md:static top-full left-0 w-full md:w-auto shadow-lg md:shadow-none transition-all duration-200 ease-in-out md:flex-1
      `}>
        <div className="space-y-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 md:py-2.5 rounded-xl text-sm font-medium transition-colors ${
                currentView === item.id
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 md:py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Sign Out
          </button>

          <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 hidden md:block">
            <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-tighter">System Health</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-600 font-medium">Cloud Node Active</span>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
