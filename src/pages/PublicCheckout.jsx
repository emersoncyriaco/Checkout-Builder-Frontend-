import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import CheckoutRenderer from '../components/checkout/CheckoutRenderer';
import API_BASE_URL from '../config/api';

export default function PublicCheckout() {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkoutData, setCheckoutData] = useState(null);

  useEffect(() => {
    fetchCheckout();
  }, [slug]);

  const fetchCheckout = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/builder/${slug}`);
      const data = await res.json();
      
      if (!data.success) {
        setError('Checkout não encontrado');
        return;
      }

      setCheckoutData(data.checkout);
    } catch (err) {
      setError('Erro ao carregar checkout');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentCreated = async ({ formData, paymentData }) => {
    try {
      const checkoutType = checkoutData?.settings?.checkoutType || '2-step';
      
      // PIX MODAL: Pagamento direto sem dados do cliente
      if (checkoutType === 'pix-modal') {
        const payload = {
          amount: paymentData.total,
          description: checkoutData.product?.name || 'Produto',
          cliente: {
            nome: 'Comprador',
            email: 'comprador@checkout.com',
            cpf: '00000000000',
            telefone: '00000000000'
          },
          checkout_slug: slug
        };

        const res = await fetch(`${API_BASE_URL}/api/payments/create`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        
        if (data.success && data.pix) {
          return data;
        } else {
          alert(`Erro ao criar pagamento: ${data.error || 'Erro desconhecido'}`);
          return null;
        }
      }

      // CHECKOUT TRADICIONAL: Com dados do cliente
      const payload = {
        amount: paymentData.total,
        description: checkoutData.product?.name || 'Produto',
        cliente: {
          nome: formData.name,
          email: formData.email,
          cpf: formData.cpf,
          telefone: formData.phone
        },
        checkout_slug: slug
      };

      if (checkoutType === '3-step') {
        payload.endereco = {
          cep: formData.cep,
          rua: formData.street,
          numero: formData.number,
          complemento: formData.complement,
          bairro: formData.neighborhood,
          cidade: formData.city,
          estado: formData.state
        };
      }

      const res = await fetch(`${API_BASE_URL}/api/payments/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      
      console.log('Resposta do pagamento:', data);
      
      if (data.success && data.pix) {
        return data;
      } else {
        alert(`Erro ao criar pagamento: ${data.error || 'Erro desconhecido'}`);
        return null;
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao processar pagamento');
      return null;
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--cor-fundo-pagina)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '48px', height: '48px', border: '4px solid var(--cor-primaria)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: '#f7f9fc', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
        <svg width="64" height="64" fill="none" stroke="#EF4444" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1F2937' }}>{error}</h2>
      </div>
    );
  }

  return <CheckoutRenderer checkoutData={checkoutData} mode="desktop" onPaymentCreated={handlePaymentCreated} />;
}
