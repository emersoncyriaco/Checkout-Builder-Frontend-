// Configuração centralizada da API
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://checkout-builder-backend.onrender.com';

export const API_ENDPOINTS = {
  // Payments
  createPayment: '/api/payments/create',
  getPaymentStatus: (id) => `/api/payments/status/${id}`,
  
  // Builder
  checkouts: '/api/builder/checkouts',
  checkout: (slug) => `/api/builder/checkouts/${slug}`,
  
  // Gateways
  gateways: '/api/gateways',
  activeGateways: '/api/gateways?activeOnly=true',
  gateway: (type) => `/api/gateways/${type}`,
  testGateway: (type) => `/api/gateways/${type}/test`,
  
  // Integrations
  integrations: '/api/integrations',
  
  // Upload
  upload: '/api/upload',
  
  // PIX Modal
  pixModal: '/api/pix-modal/create',
  
  // Utils
  cep: (cep) => `/api/cep/${cep}`,
  
  // Webhooks
  webhook: '/api/webhooks/paradisepag'
};

export default API_BASE_URL;
