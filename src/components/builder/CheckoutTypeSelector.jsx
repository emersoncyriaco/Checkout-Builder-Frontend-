import { useState } from 'react';
import { useCheckoutStore } from '../../store/checkoutStore';

export default function CheckoutTypeSelector() {
  const { config, updateSettings } = useCheckoutStore();
  const [expanded, setExpanded] = useState(false);

  const checkoutType = config.settings?.checkoutType || '2-step';

  const handleChange = (type) => {
    updateSettings({ checkoutType: type });
  };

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
        <span className="font-semibold text-white text-sm">Tipo de Checkout</span>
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
        <div className="mt-2 p-3 rounded-lg space-y-3" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <label 
            className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition"
            style={{ 
              backgroundColor: checkoutType === '2-step' ? 'rgba(0,178,103,0.1)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${checkoutType === '2-step' ? 'rgba(0,178,103,0.3)' : 'rgba(255,255,255,0.05)'}`
            }}
          >
            <input
              type="radio"
              name="checkoutType"
              value="2-step"
              checked={checkoutType === '2-step'}
              onChange={(e) => handleChange(e.target.value)}
              className="mt-0.5"
              style={{ accentColor: '#00B267' }}
            />
            <div>
              <div className="text-white text-sm font-semibold mb-1">2 Etapas</div>
              <div className="text-slate-400 text-xs">
                Identificação + Pagamento
              </div>
            </div>
          </label>

          <label 
            className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition"
            style={{ 
              backgroundColor: checkoutType === '3-step' ? 'rgba(0,178,103,0.1)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${checkoutType === '3-step' ? 'rgba(0,178,103,0.3)' : 'rgba(255,255,255,0.05)'}`
            }}
          >
            <input
              type="radio"
              name="checkoutType"
              value="3-step"
              checked={checkoutType === '3-step'}
              onChange={(e) => handleChange(e.target.value)}
              className="mt-0.5"
              style={{ accentColor: '#00B267' }}
            />
            <div>
              <div className="text-white text-sm font-semibold mb-1">3 Etapas</div>
              <div className="text-slate-400 text-xs">
                Identificação + Endereço + Pagamento
              </div>
            </div>
          </label>

          <label 
            className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition"
            style={{ 
              backgroundColor: checkoutType === 'pix-modal' ? 'rgba(0,178,103,0.1)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${checkoutType === 'pix-modal' ? 'rgba(0,178,103,0.3)' : 'rgba(255,255,255,0.05)'}`
            }}
          >
            <input
              type="radio"
              name="checkoutType"
              value="pix-modal"
              checked={checkoutType === 'pix-modal'}
              onChange={(e) => handleChange(e.target.value)}
              className="mt-0.5"
              style={{ accentColor: '#00B267' }}
            />
            <div>
              <div className="text-white text-sm font-semibold mb-1">PIX Modal ⚡</div>
              <div className="text-slate-400 text-xs">
                Pagamento direto sem formulários
              </div>
            </div>
          </label>

          <div className="pt-2 mt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <p className="text-xs text-slate-400">
              💡 Use PIX Modal para VSL e ofertas diretas
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
