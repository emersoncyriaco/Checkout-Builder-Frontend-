import API_BASE_URL from '../config/api';

const API_URL = API_BASE_URL;

export const createPayment = async (paymentData) => {
  try {
    const response = await fetch(`${API_URL}/api/payments/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Idempotency-Key': generateIdempotencyKey()
      },
      body: JSON.stringify(paymentData)
    });

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Erro ao criar pagamento:', error);
    return {
      success: false,
      error: 'Erro ao processar pagamento'
    };
  }
};

export const getPaymentStatus = async (transactionId) => {
  try {
    const response = await fetch(`${API_URL}/api/payments/${transactionId}/status`);
    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Erro ao consultar status:', error);
    return {
      success: false,
      error: 'Erro ao consultar status'
    };
  }
};

const generateIdempotencyKey = () => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
};
