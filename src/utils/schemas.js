export const defaultCheckoutConfig = {
  id: null,
  name: 'Novo Checkout',
  slug: '',
  template: 'modern',
  theme: {
    primaryColor: '#FF6B9D',
    secondaryColor: '#1a1a1a',
    backgroundColor: '#ffffff',
    textColor: '#333333',
    buttonColor: '#FF6B9D',
    buttonTextColor: '#ffffff',
    borderRadius: '8px',
  },
  components: [
    {
      id: 'header',
      type: 'header',
      enabled: true,
      order: 0,
      props: {
        title: 'Checkout Seguro',
        subtitle: '',
      }
    },
    {
      id: 'offer',
      type: 'offer',
      enabled: true,
      order: 1,
      props: {
        title: 'Produto Premium',
        description: 'Transforme sua vida hoje',
        image: '',
      }
    },
    {
      id: 'price',
      type: 'price',
      enabled: true,
      order: 2,
      props: {
        value: 97.00,
        discount: 197.00,
        label: 'De',
        showInstallments: true,
      }
    },
    {
      id: 'form',
      type: 'form',
      enabled: true,
      order: 3,
      props: {
        fields: ['name', 'email', 'phone', 'cpf'],
      }
    },
    {
      id: 'cta',
      type: 'cta',
      enabled: true,
      order: 4,
      props: {
        text: 'Finalizar Pedido',
        icon: '',
      }
    },
  ],
  product: {
    name: 'Produto',
    description: 'Descrição do produto',
    price: 97.00,
    productHash: '',
  },
  settings: {
    pixEnabled: true,
    creditCardEnabled: false,
    boletoEnabled: false,
    checkoutType: '2-step',
  }
};

export const validateCheckoutConfig = (config) => {
  if (!config.slug) return { valid: false, error: 'Slug é obrigatório' };
  if (!config.product.name) return { valid: false, error: 'Nome do produto é obrigatório' };
  if (config.product.price <= 0) return { valid: false, error: 'Preço inválido' };
  return { valid: true };
};
