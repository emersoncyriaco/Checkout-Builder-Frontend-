import { LayoutDashboard, FileText, Link2, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

export default function Sidebar({ collapsed, onToggle }) {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: 'Em breve',
      disabled: true,
      active: false
    },
    {
      id: 'checkouts',
      label: 'Meus Checkouts',
      icon: FileText,
      active: true,
      disabled: false
    },
    {
      id: 'integrations',
      label: 'Integrações',
      icon: Link2,
      active: false,
      disabled: false
    }
  ];

  return (
    <aside 
      className={clsx(
        'bg-gradient-to-b from-slate-900 to-slate-800 flex flex-col fixed h-full border-r border-slate-700/50 transition-all duration-300 z-30',
        collapsed ? 'w-16 md:w-20' : 'w-16 md:w-72'
      )}
    >
      {/* Logo & Toggle */}
      <div className={clsx(
        'flex items-center border-b border-slate-700/50',
        collapsed ? 'justify-center px-4 py-6' : 'justify-between px-4 md:px-6 py-6 md:py-8'
      )}>
        {!collapsed && (
          <div className="flex-1 min-w-0 hidden md:block">
            <h1 className="text-lg md:text-xl font-bold text-white tracking-tight truncate">
              Paradise Builder
            </h1>
            <p className="text-xs md:text-sm text-slate-400 mt-1 font-medium truncate">
              Checkout Manager
            </p>
          </div>
        )}
        
        <button
          onClick={onToggle}
          className={clsx(
            'p-1.5 md:p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-300 hover:text-white flex-shrink-0',
            collapsed && 'mx-auto'
          )}
          aria-label={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2} />
          ) : (
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2} />
          )}
        </button>
      </div>

      {/* Menu */}
      <nav className={clsx('flex-1 py-4 md:py-6', collapsed ? 'px-2' : 'px-3 md:px-4')}>
        <ul className="space-y-1 md:space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <li key={item.id}>
                <button
                  disabled={item.disabled}
                  className={clsx(
                    'w-full flex items-center rounded-lg md:rounded-xl text-sm md:text-base font-semibold transition-all duration-200',
                    collapsed ? 'px-2 md:px-4 py-3 md:py-4 justify-center' : 'px-3 md:px-4 py-2.5 md:py-3.5 gap-3 md:gap-4',
                    {
                      'bg-blue-600/20 text-blue-400 shadow-lg shadow-blue-900/20': item.active,
                      'text-slate-300 hover:bg-slate-700/50 hover:text-white': !item.active && !item.disabled,
                      'text-slate-600 cursor-not-allowed opacity-40': item.disabled
                    }
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" strokeWidth={2} />
                  
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left truncate hidden md:inline">{item.label}</span>
                      {item.badge && (
                        <span className="hidden md:inline text-xs font-bold text-slate-500 bg-slate-700/70 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full whitespace-nowrap">
                          {item.badge}
                        </span>
                      )}
                      {item.active && (
                        <div className="hidden md:block w-1.5 md:w-2 h-1.5 md:h-2 bg-blue-400 rounded-full shadow-sm shadow-blue-400/50"></div>
                      )}
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer - esconde em telas pequenas ou quando colapsado */}
      {!collapsed && (
        <div className="hidden md:block px-4 md:px-6 py-4 md:py-6 border-t border-slate-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs md:text-sm">
              PB
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs md:text-sm font-semibold text-white truncate">
                Paradise Builder
              </p>
              <p className="text-[10px] md:text-xs text-slate-400 truncate">
                Versão 2.0 Pro
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
