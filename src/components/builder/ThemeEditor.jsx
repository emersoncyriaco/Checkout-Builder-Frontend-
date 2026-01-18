import { useState } from 'react';
import { useCheckoutStore } from '../../store/checkoutStore';

export default function ThemeEditor() {
  const { config, updateTheme } = useCheckoutStore();
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-3 rounded-lg transition"
        style={{ 
          backgroundColor: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <span className="font-semibold text-white text-sm">Tema e Cores</span>
        <svg 
          className={`w-4 h-4 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="mt-2 space-y-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Cor Primária
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.theme.primaryColor}
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <input
                type="text"
                value={config.theme.primaryColor}
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded text-sm text-white placeholder-slate-500"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                placeholder="#00B267"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Cor do Botão
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.theme.buttonColor || config.theme.primaryColor}
                onChange={(e) => updateTheme({ buttonColor: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <input
                type="text"
                value={config.theme.buttonColor || config.theme.primaryColor}
                onChange={(e) => updateTheme({ buttonColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded text-sm text-white placeholder-slate-500"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Cor de Fundo
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.theme.backgroundColor}
                onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <input
                type="text"
                value={config.theme.backgroundColor}
                onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded text-sm text-white placeholder-slate-500"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Cor do Texto
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.theme.textColor}
                onChange={(e) => updateTheme({ textColor: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <input
                type="text"
                value={config.theme.textColor}
                onChange={(e) => updateTheme({ textColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded text-sm text-white placeholder-slate-500"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
