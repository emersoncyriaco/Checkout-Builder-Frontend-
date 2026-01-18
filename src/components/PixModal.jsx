import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

export default function PixModal({ pixData, onClose }) {
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (canvasRef.current && pixData?.qr_code) {
      const size = Math.min(window.innerWidth - 180, 200);
      QRCode.toCanvas(
        canvasRef.current,
        pixData.qr_code,
        {
          width: size,
          margin: 0,
          color: {
            dark: '#1a1a1a',
            light: '#FFFFFF'
          }
        }
      );
    }
  }, [pixData]);

  const handleCopy = () => {
    const code = pixData.copy_paste || pixData.qr_code;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!pixData) return null;

  const expirationMinutes = pixData?.expirationMinutes ?? 5;
  const expirationDate = new Date();
  expirationDate.setMinutes(expirationDate.getMinutes() + expirationMinutes);

  const formattedExpiration = expirationDate.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          maxWidth: '440px',
          width: '100%',
          padding: '32px 24px 24px',
          boxShadow: '0 24px 48px rgba(0,0,0,0.12)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: 'none',
            background: '#f3f4f6',
            color: '#9ca3af',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            fontWeight: '300',
            lineHeight: 1
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#e5e7eb';
            e.currentTarget.style.color = '#6b7280';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = '#f3f4f6';
            e.currentTarget.style.color = '#9ca3af';
          }}
        >
          ×
        </button>

        {/* Ícone de Sucesso com Halo */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          marginTop: '8px',
          flexShrink: 0
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#22C55E"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="9" />
            </svg>
          </div>
        </div>

        {/* Título */}
        <h2 style={{ 
          fontSize: '24px',
          fontWeight: '700',
          color: '#1f2937',
          textAlign: 'center',
          margin: 0,
          lineHeight: 1.2,
          flexShrink: 0
        }}>
          Pagamento Gerado!
        </h2>

        {/* Expiração */}
        <p style={{ 
          fontSize: '14px',
          color: '#6b7280',
          textAlign: 'center',
          margin: 0,
          lineHeight: 1.4,
          flexShrink: 0
        }}>
          Expira em: {formattedExpiration}
        </p>

        {/* Valor */}
        {(pixData.amount || pixData.value) && (
          <div style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1f2937',
            textAlign: 'center',
            letterSpacing: '-0.5px',
            flexShrink: 0
          }}>
            R$ {((pixData.amount || pixData.value) / 100).toFixed(2).replace('.', ',')}
          </div>
        )}

        {/* QR Code Container */}
        <div
          style={{
            border: '2px dashed #d1d5db',
            borderRadius: '16px',
            padding: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#fafafa',
            flexShrink: 0
          }}
        >
          <canvas ref={canvasRef} style={{ display: 'block' }} />
        </div>

        {/* Código PIX Copia e Cola */}
        <div
          style={{
            background: '#f3f4f6',
            borderRadius: '12px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexShrink: 0
          }}
        >
          <div
            style={{
              flex: 1,
              fontSize: '11px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              color: '#4b5563',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              lineHeight: 1.4
            }}
          >
            {pixData.copy_paste || pixData.qr_code}
          </div>
          <button
            onClick={handleCopy}
            style={{
              padding: '4px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b7280',
              flexShrink: 0
            }}
            title="Copiar código"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          </button>
        </div>

        {/* Botão Copiar */}
        <button
          onClick={handleCopy}
          style={{
            width: '100%',
            height: '52px',
            background: copied ? '#16a34a' : '#22c55e',
            borderRadius: '12px',
            border: 'none',
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            transition: 'all 0.2s ease',
            flexShrink: 0
          }}
          onMouseOver={(e) => !copied && (e.currentTarget.style.background = '#16a34a')}
          onMouseOut={(e) => !copied && (e.currentTarget.style.background = '#22c55e')}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {copied ? (
              <path d="M5 13l4 4L19 7" />
            ) : (
              <>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </>
            )}
          </svg>
          {copied ? 'Código Copiado!' : 'Copiar Código PIX'}
        </button>

        {/* Texto Informativo */}
        <p
          style={{
            fontSize: '13px',
            textAlign: 'center',
            color: '#9ca3af',
            lineHeight: 1.5,
            margin: 0,
            flexShrink: 0
          }}
        >
          Ao pagar, você receberá a confirmação imediatamente neste dispositivo.
        </p>
      </div>
    </div>
  );
}
