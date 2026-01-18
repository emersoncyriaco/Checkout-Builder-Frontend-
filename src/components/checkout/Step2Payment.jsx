import { useState } from 'react';

export default function Step2Payment({ formData, onChange, product, total, onBack, onFinish, paymentMethods = ['pix', 'credit_card'] }) {
  const availableMethods = {
    pix: paymentMethods.includes('pix'),
    card: paymentMethods.includes('credit_card')
  };

  const defaultMethod = availableMethods.pix ? 'pix' : 'card';
  const [selectedMethod, setSelectedMethod] = useState(formData.paymentMethod || defaultMethod);
  const [focusedField, setFocusedField] = useState(null);

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
    onChange({ paymentMethod: method });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFinish({ total });
  };

  const getInputStyle = (field) => {
    const isFocused = focusedField === field;
    
    return {
      width: '100%',
      height: '48px',
      padding: '0 16px',
      fontSize: '15px',
      fontWeight: '400',
      color: '#1a1a1a',
      backgroundColor: isFocused ? '#ffffff' : '#f8f9fa',
      border: isFocused ? '2px solid var(--cor-primaria, #1a1a1a)' : '2px solid transparent',
      borderRadius: '8px',
      outline: 'none',
      transition: 'all 0.2s ease',
      fontFamily: 'inherit'
    };
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '32px 24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      border: '1px solid #f1f3f5'
    }}>
      {/* Cabeçalho */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        marginBottom: '28px' 
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: 'var(--cor-primaria, #1a1a1a)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <svg width="20" height="20" fill="none" stroke="#ffffff" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <h2 style={{ 
          fontSize: '22px', 
          fontWeight: '600', 
          color: '#1a1a1a',
          margin: 0,
          letterSpacing: '-0.5px'
        }}>
          Método de Pagamento
        </h2>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Abas de Método de Pagamento - Apenas se houver mais de uma opção */}
        {availableMethods.pix && availableMethods.card && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '12px',
            padding: '4px',
            backgroundColor: '#f8f9fa',
            borderRadius: '10px'
          }}>
            <button
              type="button"
              onClick={() => handleMethodChange('pix')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                height: '48px',
                fontSize: '14px',
                fontWeight: '600',
                color: selectedMethod === 'pix' ? '#ffffff' : '#495057',
                backgroundColor: selectedMethod === 'pix' ? 'var(--cor-primaria, #1a1a1a)' : 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              PIX
            </button>
            
            <button
              type="button"
              onClick={() => handleMethodChange('card')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                height: '48px',
                fontSize: '14px',
                fontWeight: '600',
                color: selectedMethod === 'card' ? '#ffffff' : '#495057',
                backgroundColor: selectedMethod === 'card' ? 'var(--cor-primaria, #1a1a1a)' : 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Cartão
            </button>
          </div>
        )}

        {/* Formulário PIX */}
        {availableMethods.pix && selectedMethod === 'pix' && (
          <div style={{
            padding: '24px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <svg width="56" height="56" fill="var(--cor-primaria, #1a1a1a)" viewBox="0 0 24 24" style={{ margin: '0 auto 16px' }}>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <h3 style={{ 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#1a1a1a', 
              marginBottom: '8px' 
            }}>
              Pagamento via PIX
            </h3>
            <p style={{ 
              fontSize: '14px', 
              color: '#6c757d', 
              marginBottom: '16px',
              lineHeight: '1.5'
            }}>
              Após clicar em "Finalizar", você receberá o QR Code para pagamento instantâneo.
            </p>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '6px', 
              fontSize: '13px', 
              fontWeight: '500',
              color: 'var(--cor-primaria, #1a1a1a)'
            }}>
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Aprovação imediata
            </div>
          </div>
        )}

        {/* Formulário Cartão de Crédito */}
        {availableMethods.card && selectedMethod === 'card' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Número do Cartão */}
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '500', 
                color: '#495057', 
                marginBottom: '8px' 
              }}>
                Número do Cartão
              </label>
              <input
                type="text"
                value={formData.cardNumber || ''}
                onChange={(e) => onChange({ cardNumber: e.target.value })}
                onFocus={() => setFocusedField('cardNumber')}
                onBlurCapture={() => setFocusedField(null)}
                placeholder="0000 0000 0000 0000"
                maxLength="19"
                style={getInputStyle('cardNumber')}
              />
            </div>

            {/* Nome no Cartão */}
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '500', 
                color: '#495057', 
                marginBottom: '8px' 
              }}>
                Nome no Cartão
              </label>
              <input
                type="text"
                value={formData.cardName || ''}
                onChange={(e) => onChange({ cardName: e.target.value })}
                onFocus={() => setFocusedField('cardName')}
                onBlurCapture={() => setFocusedField(null)}
                placeholder="Como está escrito no cartão"
                style={getInputStyle('cardName')}
              />
            </div>

            {/* Validade e CVV */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ 
                  display: 'block', 
                  fontSize: '14px', 
                  fontWeight: '500', 
                  color: '#495057', 
                  marginBottom: '8px' 
                }}>
                  Validade
                </label>
                <input
                  type="text"
                  value={formData.cardExpiry || ''}
                  onChange={(e) => onChange({ cardExpiry: e.target.value })}
                  onFocus={() => setFocusedField('cardExpiry')}
                  onBlurCapture={() => setFocusedField(null)}
                  placeholder="MM/AA"
                  maxLength="5"
                  style={getInputStyle('cardExpiry')}
                />
              </div>

              <div>
                <label style={{ 
                  display: 'block', 
                  fontSize: '14px', 
                  fontWeight: '500', 
                  color: '#495057', 
                  marginBottom: '8px' 
                }}>
                  CVV
                </label>
                <input
                  type="text"
                  value={formData.cardCvv || ''}
                  onChange={(e) => onChange({ cardCvv: e.target.value })}
                  onFocus={() => setFocusedField('cardCvv')}
                  onBlurCapture={() => setFocusedField(null)}
                  placeholder="123"
                  maxLength="4"
                  style={getInputStyle('cardCvv')}
                />
              </div>
            </div>
          </div>
        )}

        {/* Botões */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button 
            type="button" 
            onClick={onBack}
            style={{
              height: '50px',
              padding: '0 24px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#495057',
              backgroundColor: '#f8f9fa',
              border: '2px solid #e9ecef',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit',
              flexShrink: 0
            }}
          >
            ← Voltar
          </button>
          <button 
            type="submit"
            style={{
              flex: 1,
              height: '50px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#ffffff',
              backgroundColor: 'var(--cor-primaria, #1a1a1a)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
          >
            {selectedMethod === 'pix' ? 'Gerar QR Code PIX' : 'Finalizar Pagamento'}
          </button>
        </div>
      </form>
    </div>
  );
}
