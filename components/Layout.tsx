
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  onToggleTheme: () => void;
  isDark: boolean;
  showTabs?: boolean;
  currentView: string;
  onNavigate: (view: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = "Airfryer 100", 
  onBack, 
  onToggleTheme, 
  isDark,
  showTabs = true,
  currentView,
  onNavigate
}) => {
  return (
    <div className={`flex flex-col h-screen max-w-[1080px] mx-auto overflow-hidden relative shadow-2xl ${isDark ? 'dark' : ''}`}>
      {/* Header con Safe Area para iOS */}
      <header className="sticky top-0 z-40 glass-nav px-6 pt-12 pb-4 border-b border-neutral-200/40 dark:border-neutral-800/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onBack && (
            <button 
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 shadow-sm transition-all active:scale-90"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
          )}
          <h1 className="text-xl font-black text-[#556B2F] dark:text-[#a3c26b] tracking-tight truncate max-w-[220px]">
            {title}
          </h1>
        </div>
        <button 
          onClick={onToggleTheme}
          className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 shadow-sm transition-all active:rotate-45"
        >
          <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
      </header>

      {/* Contenedor Principal */}
      <main className="flex-1 overflow-y-auto ios-scroll bg-[#f8f7f2] dark:bg-neutral-900 pb-32">
        {children}
      </main>

      {/* Navegación Inferior Flotante */}
      {showTabs && (
        <div className="fixed bottom-0 left-0 right-0 p-6 pb-10 z-50 flex justify-center pointer-events-none">
          <nav className="glass-nav pointer-events-auto border border-white/50 dark:border-neutral-700/30 px-6 py-4 flex justify-around items-center rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-500 max-w-sm w-full">
            <TabButton 
              icon="fa-house-chimney" 
              label="Recetas" 
              isActive={currentView === 'MAIN'} 
              onClick={() => onNavigate('MAIN')} 
            />
            <TabButton 
              icon="fa-bookmark" 
              label="Favoritos" 
              isActive={currentView === 'FAVORITES'} 
              onClick={() => onNavigate('FAVORITES')} 
            />
          </nav>
        </div>
      )}
    </div>
  );
};

const TabButton = ({ icon, label, isActive, onClick }: { icon: string, label: string, isActive: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 transition-all duration-500 relative py-2 px-5 rounded-full ${
      isActive 
        ? 'bg-[#556B2F] text-white shadow-lg shadow-[#556B2F]/30' 
        : 'text-neutral-400 dark:text-neutral-500'
    }`}
  >
    <i className={`fa-solid ${icon} ${isActive ? 'text-lg' : 'text-xl'}`}></i>
    {isActive && (
      <span className="text-xs font-black uppercase tracking-widest animate-in fade-in slide-in-from-left-2 duration-300">
        {label}
      </span>
    )}
  </button>
);

export default Layout;
