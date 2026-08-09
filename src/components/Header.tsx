import React from 'react';

interface HeaderProps {
  onReset: () => void;
  activeTab?: 'home' | 'history' | 'reports' | 'profile';
  onTabChange?: (tab: 'home' | 'history' | 'reports' | 'profile') => void;
  showBack?: boolean;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onReset,
  activeTab = 'home',
  onTabChange,
  showBack = false,
  onBack,
}) => {
  return (
    <header className="w-full sticky top-0 bg-[#f7f9ff] shadow-sm shadow-[#003c90]/10 z-40 border-b border-[#e3efff]">
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 max-w-[1140px] mx-auto">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button
              onClick={onBack || onReset}
              className="text-[#003c90] hover:opacity-80 transition-opacity active:scale-95 p-1 -ml-1 rounded-full"
              aria-label="Go back"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
          ) : null}

          <button
            onClick={onReset}
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#003c90] tracking-tight">
              FairBill
            </h1>
          </button>
        </div>

        {/* Desktop Nav */}
        {onTabChange && (
          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => onTabChange('home')}
              className={`font-['Work_Sans'] font-semibold text-sm flex items-center gap-1.5 py-1 px-3 rounded-full transition-all ${
                activeTab === 'home'
                  ? 'text-[#003c90] bg-[#e3efff]'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">home</span>
              Home
            </button>
            <button
              onClick={() => onTabChange('history')}
              className={`font-['Work_Sans'] font-semibold text-sm flex items-center gap-1.5 py-1 px-3 rounded-full transition-all ${
                activeTab === 'history'
                  ? 'text-[#003c90] bg-[#e3efff]'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">receipt_long</span>
              History
            </button>
            <button
              onClick={() => onTabChange('reports')}
              className={`font-['Work_Sans'] font-semibold text-sm flex items-center gap-1.5 py-1 px-3 rounded-full transition-all ${
                activeTab === 'reports'
                  ? 'text-[#003c90] bg-[#e3efff]'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">analytics</span>
              Reports
            </button>
            <button
              onClick={() => onTabChange('profile')}
              className={`font-['Work_Sans'] font-semibold text-sm flex items-center gap-1.5 py-1 px-3 rounded-full transition-all ${
                activeTab === 'profile'
                  ? 'text-[#003c90] bg-[#e3efff]'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">person</span>
              Profile
            </button>
          </nav>
        )}

        <button
          onClick={() => onTabChange && onTabChange('profile')}
          className="text-[#003c90] hover:opacity-80 transition-opacity active:scale-95 p-1 rounded-full"
          aria-label="Profile"
        >
          <span className="material-symbols-outlined text-[28px]">account_circle</span>
        </button>
      </div>
    </header>
  );
};

