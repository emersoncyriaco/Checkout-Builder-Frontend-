import ThemeEditor from './ThemeEditor';
import ComponentPanel from './ComponentPanel';
import CheckoutTypeSelector from './CheckoutTypeSelector';
import PixModalConfig from './PixModalConfig';
import { useCheckoutStore } from '../../store/checkoutStore';

export default function BuilderSidebar({ onSave, saving }) {
  const { config } = useCheckoutStore();

  return (
    <div className="flex flex-col h-screen" style={{ width: '300px', backgroundColor: '#0f172a' }}>
      <div className="p-6 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <h1 className="text-xl font-bold text-white mb-1">Flux Checkout</h1>
        <p className="text-xs text-slate-400">Configure seu checkout</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
        <CheckoutTypeSelector />
        <PixModalConfig />
        <ComponentPanel />
        <ThemeEditor />
      </div>

      <div className="p-4 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button
          onClick={onSave}
          disabled={saving}
          className="w-full px-4 py-3 rounded-lg font-semibold transition"
          style={{
            backgroundColor: saving ? '#475569' : '#00B267',
            color: '#ffffff',
            opacity: saving ? 0.7 : 1,
            cursor: saving ? 'not-allowed' : 'pointer'
          }}
        >
          {saving ? 'Salvando...' : 'Salvar Checkout'}
        </button>
        <p className="text-xs text-slate-500 text-center mt-3">
          Paradise v2.0
        </p>
      </div>
    </div>
  );
}
