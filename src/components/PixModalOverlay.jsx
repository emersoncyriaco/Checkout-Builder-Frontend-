import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

export default function PixModalOverlay({ pixData, product, onClose }) {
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
        },
        (error) => {
          if (error) console.error('Erro ao gerar QR Code:', error);
        }
      );
    }
  }, [pixData]);

  const handleCopy = async () => {
    if (pixData?.qr_code) {
      try {
        await navigator.clipboard.writeText(pixData.qr_code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Erro ao copiar:', err);
      }
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!pixData) return null;

  return (
    <div 
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '16px'
      }}
    >
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        maxWidth: '440px',
        width: '100%',
        padding: '32px 24px 24px',
        position: 'relative',
        boxShadow: '0 24px 48px rgba(0, 0, 0, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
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
            backgroundColor: '#f3f4f6',
            color: '#9ca3af',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            fontWeight: '300',
            transition: 'all 0.2s ease',
            lineHeight: 1,
            zIndex: 1
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#e5e7eb';
            e.currentTarget.style.color = '#6b7280';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6';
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

        {/* Nome do Produto (se disponível) */}
        {product?.name && (
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.4,
            flexShrink: 0
          }}>
            {product.name}
          </p>
        )}

        {/* Valor */}
        <div style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#1f2937',
          textAlign: 'center',
          letterSpacing: '-0.5px',
          flexShrink: 0
        }}>
          R$ {(pixData.amount?.toFixed(2) || product?.price?.toFixed(2) || '0,00').replace('.', ',')}
        </div>

        {/* QR Code */}
        <div style={{
          border: '2px dashed #d1d5db',
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#fafafa',
          flexShrink: 0
        }}>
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
            {pixData.qr_code}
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
            backgroundColor: copied ? '#16a34a' : '#22c55e',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexShrink: 0
          }}
          onMouseOver={(e) => !copied && (e.currentTarget.style.backgroundColor = '#16a34a')}
          onMouseOut={(e) => !copied && (e.currentTarget.style.backgroundColor = '#22c55e')}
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
        <p style={{
          fontSize: '13px',
          color: '#9ca3af',
          textAlign: 'center',
          lineHeight: 1.5,
          margin: 0,
          flexShrink: 0
        }}>
          Pagamento via PIX. Confirmação automática após o pagamento.
        </p>
      </div>
    </div>
  );
}
