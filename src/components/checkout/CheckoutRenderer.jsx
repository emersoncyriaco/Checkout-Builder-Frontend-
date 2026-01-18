import { useState } from 'react';
import ThemeInjector from './ThemeInjector';
import CheckoutStepper from './CheckoutStepper';
import ProductCard from './ProductCard';
import Step1Identification from './Step1Identification';
import Step2Address from './Step2Address';
import Step2Payment from './Step2Payment';
import PixModal from '../PixModal';
import PixModalOverlay from '../PixModalOverlay';

export default function CheckoutRenderer({ 
  checkoutData, 
  mode = 'desktop',
  onPaymentCreated 
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [pixData, setPixData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    paymentMethod: 'pix',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const handleFormChange = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNextStep = () => {
    const checkoutType = checkoutData?.settings?.checkoutType || '2-step';
    const maxSteps = checkoutType === '3-step' ? 3 : 2;
    setCurrentStep(prev => Math.min(prev + 1, maxSteps));
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleFinish = async (paymentData) => {
    if (onPaymentCreated) {
      const result = await onPaymentCreated({ formData, paymentData });
      if (result?.pix) {
        setPixData(result.pix);
      }
    }
  };

  // PIX MODAL: Gera PIX imediatamente ao clicar
  const handlePixModalClick = async () => {
    setLoading(true);
    try {
      const paymentData = { total };
      if (onPaymentCreated) {
        const result = await onPaymentCreated({ formData, paymentData });
        if (result?.pix) {
          setPixData(result.pix);
        }
      }
    } catch (error) {
      console.error('Erro ao gerar PIX:', error);
      alert('Erro ao gerar pagamento PIX. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (!checkoutData) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#f7f9fc', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div style={{ 
          width: '48px', 
          height: '48px', 
          border: '4px solid #00B267', 
          borderTopColor: 'transparent', 
          borderRadius: '50%', 
          animation: 'spin 1s linear infinite' 
        }} />
      </div>
    );
  }

  const theme = checkoutData.theme || {};
  const product = checkoutData.product;
  const productTotal = (product?.price || 0);
  const total = Math.min(productTotal, 20.00);
  const checkoutType = checkoutData?.settings?.checkoutType || '2-step';
  const totalSteps = checkoutType === '3-step' ? 3 : 2;

  // MODO PIX MODAL: Renderiza apenas botão que abre overlay
  if (checkoutType === 'pix-modal') {
    return (
      <>
        <ThemeInjector theme={theme} />
        
        {pixData && (
          <PixModalOverlay 
            pixData={pixData} 
            product={product}
            onClose={() => setPixData(null)} 
          />
        )}
        
        <div style={{ minHeight: '100vh', background: '#f7f9fc', padding: '20px 16px' }}>
          <div style={{ maxWidth: '450px', margin: '0 auto' }}>
            <ProductCard product={product} />
            
            {/* Botão Comprar Agora - Gera PIX e Abre Modal */}
            <button
              onClick={handlePixModalClick}
              disabled={loading}
              style={{
                width: '100%',
                height: '56px',
                backgroundColor: loading ? '#6c757d' : 'var(--cor-primaria, #1a1a1a)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: loading ? 0.7 : 1
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.2)';
                }
              }}
              onMouseOut={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                }
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '3px solid #ffffff',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                  }} />
                  Gerando PIX...
                </>
              ) : (
                <>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Comprar Agora com PIX
                </>
              )}
            </button>

            {/* Info rápida */}
            <div style={{
              marginTop: '16px',
              padding: '16px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              textAlign: 'center'
            }}>
              <p style={{
                fontSize: '13px',
                color: '#6c757d',
                margin: 0,
                lineHeight: 1.5
              }}>
                ⚡ Pagamento instantâneo via PIX<br />
                <span style={{ fontSize: '12px' }}>Confirmação automática em segundos</span>
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // CHECKOUT TRADICIONAL (2-step ou 3-step)

  return (
    <>
      <ThemeInjector theme={theme} />
      
      {pixData && <PixModal pixData={pixData} onClose={() => setPixData(null)} />}
      
      <div style={{ minHeight: '100vh', background: '#f7f9fc', padding: '20px 16px' }}>
        <div style={{ maxWidth: '450px', margin: '0 auto' }}>
          {/* Stepper minimalista */}
          <CheckoutStepper currentStep={currentStep} totalSteps={totalSteps} />
          
          {/* Card de Produto */}
          <ProductCard product={product} />
          
          {currentStep === 1 && (
            <Step1Identification
              formData={formData}
              onChange={handleFormChange}
              onNext={handleNextStep}
            />
          )}

          {currentStep === 2 && checkoutType === '3-step' && (
            <Step2Address
              formData={formData}
              onChange={handleFormChange}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}

          {((currentStep === 2 && checkoutType === '2-step') || (currentStep === 3 && checkoutType === '3-step')) && (
            <>
              <Step2Payment
                formData={formData}
                onChange={handleFormChange}
                product={product}
                total={total}
                onBack={handlePrevStep}
                onFinish={handleFinish}
                paymentMethods={checkoutData?.settings?.paymentMethods || ['pix', 'credit_card']}
              />

              <div className="checkout-card" style={{ marginTop: '16px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#2D3748', marginBottom: '16px' }}>
                  Resumo do Pedido
                </h3>

                {product?.image && (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '16px' }}
                  />
                )}
                
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '14px', color: '#718096' }}>Produto</span>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#2D3748' }}>{product?.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '14px', color: '#718096' }}>Valor</span>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#2D3748' }}>
                      R$ {productTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  
                  {productTotal > 20.00 && (
                    <div style={{ padding: '8px 12px', background: '#FFF8E1', borderRadius: '6px', marginBottom: '12px' }}>
                      <p style={{ fontSize: '12px', color: '#F57C00', margin: 0 }}>
                        ⚠️ Valor limitado a R$ 20,00 para testes
                      </p>
                    </div>
                  )}
                  
                  <div style={{ paddingTop: '12px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '16px', fontWeight: '700', color: '#2D3748' }}>Total</span>
                    <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--cor-primaria)' }}>
                      R$ {total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '16px', borderTop: '1px solid #E2E8F0' }}>
                  <div className="security-badge">
                    <svg width="18" height="18" fill="none" stroke="var(--cor-primaria)" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Ambiente Seguro</span>
                  </div>
                  
                  <div className="security-badge">
                    <svg width="18" height="18" fill="none" stroke="var(--cor-primaria)" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Reembolso Garantido</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
