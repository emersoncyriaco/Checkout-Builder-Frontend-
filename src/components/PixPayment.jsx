import { useState } from 'react';
import './PixPayment.css';

function PixPayment({ pixData, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pixData.copy_paste);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log('Erro ao copiar');
    }
  };

  return (
    <div className="pix-overlay">
      <div className="pix-container">
        <div className="pix-header">
          <h2>Pagamento PIX</h2>
          <button className="pix-close" onClick={onClose}>×</button>
        </div>

        <div className="pix-content">
          {pixData.qr_code_base64 && (
            <div className="pix-qrcode">
              <img 
                src={`data:image/png;base64,${pixData.qr_code_base64}`} 
                alt="QR Code PIX" 
              />
            </div>
          )}

          <div className="pix-instructions">
            <p>Escaneie o QR Code com o app do seu banco</p>
            <p>ou copie o código abaixo:</p>
          </div>

          <div className="pix-code">
            <input 
              type="text" 
              value={pixData.copy_paste} 
              readOnly 
            />
            <button 
              className={`pix-copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? 'Copiado!' : 'Copiar'}
            </button>
          </div>

          {pixData.expires_at && (
            <div className="pix-expiration">
              Válido até {new Date(pixData.expires_at).toLocaleString('pt-BR')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PixPayment;
