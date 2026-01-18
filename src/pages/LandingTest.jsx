import { useEffect } from 'react';

export default function LandingTest() {
  const product = {
    name: 'E-book Premium de Marketing Digital',
    price: 19.90,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop'
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/pix-modal.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      {/* Landing Page */}
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          maxWidth: '600px',
          width: '100%',
          textAlign: 'center'
        }}>
          {/* Hero Section */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: '48px 32px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}>
            {/* Imagem do Produto */}
            <div style={{
              width: '160px',
              height: '160px',
              margin: '0 auto 24px',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
            }}>
              <img 
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>

            {/* Título */}
            <h1 style={{
              fontSize: '32px',
              fontWeight: '800',
              color: '#1a1a1a',
              margin: '0 0 16px 0',
              lineHeight: 1.2
            }}>
              {product.name}
            </h1>

            {/* Descrição */}
            <p style={{
              fontSize: '16px',
              color: '#6c757d',
              margin: '0 0 32px 0',
              lineHeight: 1.6
            }}>
              Aprenda as melhores estratégias de marketing digital e transforme seu negócio online em uma máquina de vendas.
            </p>

            {/* Preço */}
            <div style={{
              marginBottom: '32px'
            }}>
              <div style={{
                fontSize: '14px',
                color: '#6c757d',
                marginBottom: '8px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: '600'
              }}>
                Por apenas
              </div>
              <div style={{
                fontSize: '48px',
                fontWeight: '900',
                color: '#667eea',
                lineHeight: 1
              }}>
                R$ {product.price.toFixed(2).replace('.', ',')}
              </div>
            </div>

            {/* Botão Comprar com PIX Modal */}
            <button
              onClick={() => window.openPixModal('teste-r-19-90-1768600202419')}
              style={{
                width: '100%',
                height: '64px',
                backgroundColor: '#667eea',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontFamily: 'inherit'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.5)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.4)';
              }}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              Comprar Agora com PIX
            </button>

            {/* Info */}
            <div style={{
              marginTop: '24px',
              padding: '16px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px'
            }}>
              <p style={{
                fontSize: '13px',
                color: '#6c757d',
                margin: 0,
                lineHeight: 1.5
              }}>
                ⚡ Pagamento instantâneo via PIX<br />
                🔒 Ambiente 100% seguro<br />
                ✅ Acesso imediato após confirmação
              </p>
            </div>
          </div>

          {/* Footer */}
          <p style={{
            marginTop: '24px',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.8)',
            textAlign: 'center'
          }}>
            Landing Page de Teste - PIX Modal SDK
          </p>
        </div>
      </div>
    </>
  );
}
