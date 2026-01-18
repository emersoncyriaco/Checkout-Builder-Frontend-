import { useState } from 'react';
import { useCheckoutStore } from '../../store/checkoutStore';

export default function PixModalConfig() {
  const { config, updateSettings } = useCheckoutStore();
  const [expanded, setExpanded] = useState(true);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const pixModalConfig = config.settings?.pixModalConfig || {
    expirationMinutes: 30,
    modalText: 'Aguardando pagamento...',
    autoClose: false
  };

  const handleConfigChange = (field, value) => {
    updateSettings({
      pixModalConfig: {
        ...pixModalConfig,
        [field]: value
      }
    });
  };

  const slug = config.slug || 'seu-checkout';
  const scriptUrl = `http://localhost:5173/pix-modal.js`;
  const apiUrl = `http://localhost:4000/api/pix-modal/${slug}`;

  const exampleCode = `<!-- Cole este código no <head> da sua landing page -->
<script src="${scriptUrl}"></script>

<!-- Use este código no seu botão de compra -->
<button onclick="openPixModal('${slug}')">
  Comprar Agora com PIX
</button>`;

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const handleTestApi = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const response = await fetch(`${apiUrl}/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      setTestResult({
        success: data.success,
        message: data.success ? 'API funcionando! PIX gerado com sucesso.' : data.message,
        data: data.success ? {
          produto: data.data.product.name,
          preco: `R$ ${data.data.product.price.toFixed(2)}`,
          transactionId: data.data.transactionId
        } : null
      });
    } catch (error) {
      setTestResult({
        success: false,
        message: `Erro: ${error.message}`,
        data: null
      });
    } finally {
      setTesting(false);
    }
  };

  if (config.settings?.checkoutType !== 'pix-modal') {
    return null;
  }

  return (
    <div className="space-y-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-3 rounded-lg transition"
        style={{ 
          backgroundColor: 'rgba(255,107,157,0.1)',
          border: '1px solid rgba(255,107,157,0.3)'
        }}
      >
        <span className="font-semibold text-white text-sm">⚙️ Configuração PIX Modal</span>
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
        <div className="space-y-4 p-4 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
          
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">
              Tempo de Expiração (minutos)
            </label>
            <input
              type="number"
              min="5"
              max="120"
              value={pixModalConfig.expirationMinutes}
              onChange={(e) => handleConfigChange('expirationMinutes', parseInt(e.target.value))}
              className="w-full px-3 py-2 rounded-lg text-white text-sm"
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            />
            <p className="text-xs text-slate-500 mt-1">Tempo até o PIX expirar</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">
              Texto do Modal
            </label>
            <input
              type="text"
              value={pixModalConfig.modalText}
              onChange={(e) => handleConfigChange('modalText', e.target.value)}
              placeholder="Aguardando pagamento..."
              className="w-full px-3 py-2 rounded-lg text-white text-sm"
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            />
            <p className="text-xs text-slate-500 mt-1">Mensagem exibida no modal</p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
            <input
              type="checkbox"
              id="autoClose"
              checked={pixModalConfig.autoClose}
              onChange={(e) => handleConfigChange('autoClose', e.target.checked)}
              style={{ accentColor: '#FF6B9D' }}
            />
            <label htmlFor="autoClose" className="text-sm text-white cursor-pointer">
              Fechar modal automaticamente após pagamento
            </label>
          </div>

          {/* COMO INTEGRAR */}
          <div className="pt-4 mt-4 space-y-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 className="text-sm font-semibold text-white mb-2">🔗 Como Integrar</h3>
            
            {/* Passo 1 */}
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.2)' }}>
              <h4 className="text-xs font-semibold text-blue-400 mb-2">1. Adicione o script no &lt;head&gt;</h4>
              <pre className="text-xs text-white bg-black bg-opacity-30 px-3 py-2 rounded overflow-x-auto whitespace-pre-wrap mb-2">
{`<script src="${scriptUrl}"></script>`}
              </pre>
              <button
                onClick={() => copyToClipboard(`<script src="${scriptUrl}"></script>`)}
                className="text-xs px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
              >
                📋 Copiar
              </button>
            </div>

            {/* Passo 2 */}
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.2)' }}>
              <h4 className="text-xs font-semibold text-blue-400 mb-2">2. Adicione o botão na sua página</h4>
              <pre className="text-xs text-white bg-black bg-opacity-30 px-3 py-2 rounded overflow-x-auto whitespace-pre-wrap mb-2">
{`<button onclick="openPixModal('${slug}')">
  Comprar Agora com PIX
</button>`}
              </pre>
              <button
                onClick={() => copyToClipboard(`<button onclick="openPixModal('${slug}')">\n  Comprar Agora com PIX\n</button>`)}
                className="text-xs px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
              >
                📋 Copiar
              </button>
            </div>

            {/* Passo 3 */}
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.2)' }}>
              <h4 className="text-xs font-semibold text-blue-400 mb-2">3. Pronto! O modal abrirá automaticamente</h4>
              <p className="text-xs text-slate-300">Quando o visitante clicar, o PIX será gerado e o modal abrirá.</p>
            </div>

            {/* Botão Testar API */}
            <div className="pt-3 mt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <button
                onClick={handleTestApi}
                disabled={testing}
                className="w-full px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center justify-center gap-2"
                style={{
                  backgroundColor: testing ? 'rgba(100,100,100,0.3)' : 'rgba(0,178,103,0.2)',
                  border: testing ? '1px solid rgba(100,100,100,0.5)' : '1px solid rgba(0,178,103,0.4)',
                  color: testing ? '#999' : '#00B267',
                  cursor: testing ? 'not-allowed' : 'pointer'
                }}
              >
                {testing ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Testando...
                  </>
                ) : (
                  <>
                    🧪 Testar API do Checkout
                  </>
                )}
              </button>

              {/* Resultado do Teste */}
              {testResult && (
                <div 
                  className="mt-3 p-3 rounded-lg"
                  style={{ 
                    backgroundColor: testResult.success ? 'rgba(0,178,103,0.05)' : 'rgba(239,68,68,0.05)',
                    border: testResult.success ? '1px solid rgba(0,178,103,0.3)' : '1px solid rgba(239,68,68,0.3)'
                  }}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-lg">
                      {testResult.success ? '✅' : '❌'}
                    </span>
                    <div className="flex-1">
                      <p className={`text-xs font-semibold ${testResult.success ? 'text-green-400' : 'text-red-400'}`}>
                        {testResult.message}
                      </p>
                      
                      {testResult.data && (
                        <div className="mt-2 space-y-1">
                          {Object.entries(testResult.data).map(([key, value]) => (
                            <div key={key} className="text-xs text-slate-300">
                              <span className="font-semibold capitalize">{key}:</span> {value}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Observações */}
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,193,7,0.05)', border: '1px solid rgba(255,193,7,0.2)' }}>
              <p className="text-xs text-yellow-400 mb-1 font-semibold">⚠️ Importante</p>
              <ul className="text-xs text-slate-300 space-y-1 ml-4 list-disc">
                <li>Salve o checkout antes de integrar</li>
                <li>Use o slug correto: <code className="bg-black bg-opacity-30 px-1 rounded">{slug}</code></li>
                <li>O PIX é gerado automaticamente ao clicar</li>
                <li>Fechar modal NÃO cancela o pagamento</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
