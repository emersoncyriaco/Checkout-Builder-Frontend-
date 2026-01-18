import { useState } from 'react';
import './CheckoutButton.css';
import { createPayment } from '../services/paymentService';

function CheckoutButton({ customerData, addressData, onPaymentCreated }) {
  const [loading, setLoading] = useState(false);
  const [paymentMethod] = useState('pix');
  const amount = 18.87;

  const handleContinue = async () => {
    setLoading(true);

    try {
      const paymentData = {
        cliente: customerData,
        endereco: addressData,
        amount: amount,
        paymentMethod: paymentMethod
      };

      const result = await createPayment(paymentData);

      if (result.success && result.pix) {
        onPaymentCreated(result);
      } else {
        console.log('Erro ao processar pagamento');
      }

    } catch (error) {
      console.log('Erro ao processar pagamento');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="payment-method-section">
        <h3 className="section-title">Método de Pagamento</h3>
        
        <div className="payment-method-option selected">
          <div className="payment-method-radio">
            <input 
              type="radio" 
              id="pix" 
              name="payment" 
              value="pix"
              checked={true}
              readOnly
            />
            <label htmlFor="pix">
              <span className="payment-method-name">PIX</span>
              <span className="payment-method-description">Aprovação imediata</span>
            </label>
          </div>
        </div>

        <div className="payment-total">
          <span className="total-label">Total a pagar:</span>
          <span className="total-value">R$ {amount.toFixed(2).replace('.', ',')}</span>
        </div>
      </div>

      <button 
        className="payment-button" 
        type="button"
        onClick={handleContinue}
        disabled={loading}
      >
        {loading ? 'Processando...' : 'Gerar Pagamento'}
      </button>
    </section>
  );
}

export default CheckoutButton;
