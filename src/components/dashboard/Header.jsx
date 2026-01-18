import { Plus } from 'lucide-react';

export default function Header({ title, subtitle, onNew }) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm sm:text-base text-slate-500 mt-2 sm:mt-3 font-medium leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          
          {onNew && (
            <button
              onClick={onNew}
              className="flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold rounded-lg sm:rounded-xl transition-all duration-150 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 whitespace-nowrap flex-shrink-0"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
              <span className="hidden xs:inline">Novo Checkout</span>
              <span className="xs:hidden">Novo</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
