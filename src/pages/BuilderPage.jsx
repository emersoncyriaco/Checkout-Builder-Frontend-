import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCheckoutStore } from '../store/checkoutStore';
import { useToast } from '../components/Toast';
import BuilderSidebar from '../components/builder/BuilderSidebar';
import CheckoutRenderer from '../components/checkout/CheckoutRenderer';

export default function Builder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { config, saveConfig, loadConfig } = useCheckoutStore();
  const { addToast } = useToast();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [previewMode, setPreviewMode] = useState('mobile');

  useEffect(() => {
    if (id && id !== 'new') {
      fetchCheckout();
    } else {
      setLoading(false);
    }
  }, [id]);

  const fetchCheckout = async () => {
    try {
      const res = await fetch(`http://localhost:4000/api/builder/${id}`);
      const data = await res.json();
      
      if (data.success) {
        const theme = data.checkout.theme.colors || data.checkout.theme;
        const fetchedConfig = {
          id: data.checkout._id,
          name: data.checkout.name,
          slug: data.checkout.slug,
          theme: {
            primaryColor: theme.primary || theme.accent || '#E63462',
            secondaryColor: theme.secondary || '#1a1a1a',
            backgroundColor: theme.background || '#ffffff',
            textColor: theme.text || '#333333',
            buttonColor: theme.buttonBackground || theme.primary || '#E63462',
            buttonTextColor: theme.buttonText || '#ffffff',
            borderRadius: '8px',
          },
          product: data.checkout.product,
          template: data.checkout.template || 'modern',
          components: [],
          settings: {
            checkoutType: data.checkout.settings?.checkoutType || '2-step',
            showProgressBar: data.checkout.settings?.showProgressBar !== undefined ? data.checkout.settings.showProgressBar : true,
            requiredFields: data.checkout.settings?.requiredFields || [],
            enableTracking: data.checkout.settings?.enableTracking !== undefined ? data.checkout.settings.enableTracking : true,
            pixModalConfig: data.checkout.settings?.pixModalConfig || {
              expirationMinutes: 30,
              modalText: 'Aguardando pagamento...',
              autoClose: false
            }
          }
        };
        loadConfig(fetchedConfig);
      }
    } catch (error) {
      console.error('Erro ao carregar checkout:', error);
      addToast('Erro ao carregar checkout', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const result = await saveConfig();
      if (result.success) {
        addToast('Checkout salvo com sucesso', 'success');
        if (id === 'new') {
          navigate(`/builder/${result.checkout._id}`);
        }
      }
    } catch (error) {
      addToast(error.message || 'Erro ao salvar checkout', 'error');
    } finally {
      setSaving(false);
    }
  };

  const mockCheckoutData = {
    theme: {
      colors: {
        primary: config.theme.primaryColor || '#00B267',
        secondary: config.theme.secondaryColor || '#1a1a1a',
        accent: config.theme.primaryColor || '#00B267',
        buttonBackground: config.theme.buttonColor || config.theme.primaryColor || '#00B267',
        buttonText: config.theme.buttonTextColor || '#ffffff',
        background: config.theme.backgroundColor || '#ffffff',
        text: config.theme.textColor || '#333333',
        border: '#e0e0e0'
      }
    },
    product: config.product || {
      name: 'Produto Exemplo',
      description: 'Descrição do produto',
      price: 97.00,
      image: ''
    },
    settings: config.settings || {
      checkoutType: '2-step',
      showProgressBar: true
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      <BuilderSidebar onSave={handleSave} saving={saving} />

      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Toggle Mobile/Desktop */}
        <div style={{ 
          padding: '16px 32px', 
          borderBottom: '1px solid #e2e8f0',
          backgroundColor: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>Preview:</span>
          <div style={{ 
            display: 'inline-flex', 
            backgroundColor: '#f1f5f9', 
            borderRadius: '10px', 
            padding: '4px',
            gap: '4px'
          }}>
            <button
              onClick={() => setPreviewMode('mobile')}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
                backgroundColor: previewMode === 'mobile' ? '#00B267' : 'transparent',
                color: previewMode === 'mobile' ? '#ffffff' : '#64748b'
              }}
            >
              📱 Mobile
            </button>
            <button
              onClick={() => setPreviewMode('desktop')}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
                backgroundColor: previewMode === 'desktop' ? '#00B267' : 'transparent',
                color: previewMode === 'desktop' ? '#ffffff' : '#64748b'
              }}
            >
              💻 Desktop
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 p-8 flex items-center justify-center" style={{ backgroundColor: '#f1f5f9' }}>
          {previewMode === 'mobile' ? (
            <div style={{ 
              width: '390px',
              height: '844px',
              backgroundColor: '#ffffff',
              borderRadius: '40px',
              boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
              overflow: 'hidden',
              position: 'relative',
              border: '12px solid #1e293b'
            }}>
              {/* Notch */}
              <div style={{
                position: 'absolute',
                top: '0',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '140px',
                height: '30px',
                backgroundColor: '#1e293b',
                borderRadius: '0 0 20px 20px',
                zIndex: 10
              }} />
              
              {/* Checkout Real */}
              <div style={{ 
                width: '100%', 
                height: '100%', 
                overflowY: 'auto',
                overflowX: 'hidden'
              }}>
                <CheckoutRenderer 
                  checkoutData={mockCheckoutData} 
                  mode="mobile"
                  onPaymentCreated={() => {
                    alert('Preview: Pagamento não será processado no modo preview');
                    return null;
                  }}
                />
              </div>
            </div>
          ) : (
            <div style={{ 
              width: '100%',
              maxWidth: '1200px',
              height: '90vh',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ 
                width: '100%', 
                height: '100%', 
                overflowY: 'auto'
              }}>
                <CheckoutRenderer 
                  checkoutData={mockCheckoutData} 
                  mode="desktop"
                  onPaymentCreated={() => {
                    alert('Preview: Pagamento não será processado no modo preview');
                    return null;
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
