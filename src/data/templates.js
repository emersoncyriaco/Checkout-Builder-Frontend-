export const templates = {
  modern: {
    name: 'Moderno',
    theme: {
      primaryColor: '#FF6B9D',
      secondaryColor: '#1a1a1a',
      backgroundColor: '#ffffff',
      textColor: '#333333',
      font: 'Inter',
      radius: '12px',
    },
    components: [
      { id: 'header', type: 'header', enabled: true, order: 0, props: { title: 'Oferta Exclusiva' } },
      { id: 'offer', type: 'offer', enabled: true, order: 1, props: { title: 'Produto Premium', description: 'Aproveite esta oferta limitada' } },
      { id: 'price', type: 'price', enabled: true, order: 2, props: { value: 97.00, discount: 197.00 } },
      { id: 'form', type: 'form', enabled: true, order: 3, props: {} },
      { id: 'cta', type: 'cta', enabled: true, order: 4, props: { text: 'Garantir Minha Vaga' } },
    ]
  },
  
  minimal: {
    name: 'Minimalista',
    theme: {
      primaryColor: '#000000',
      secondaryColor: '#666666',
      backgroundColor: '#fafafa',
      textColor: '#1a1a1a',
      font: 'Inter',
      radius: '4px',
    },
    components: [
      { id: 'offer', type: 'offer', enabled: true, order: 0, props: { title: 'Seu Produto', description: 'Descrição direta e objetiva' } },
      { id: 'price', type: 'price', enabled: true, order: 1, props: { value: 49.90 } },
      { id: 'form', type: 'form', enabled: true, order: 2, props: {} },
      { id: 'cta', type: 'cta', enabled: true, order: 3, props: { text: 'Comprar Agora' } },
    ]
  },
  
  luxury: {
    name: 'Luxo',
    theme: {
      primaryColor: '#D4AF37',
      secondaryColor: '#1a1a1a',
      backgroundColor: '#0f0f0f',
      textColor: '#ffffff',
      font: 'Inter',
      radius: '16px',
    },
    components: [
      { id: 'header', type: 'header', enabled: true, order: 0, props: { title: 'Edição Premium' } },
      { id: 'offer', type: 'offer', enabled: true, order: 1, props: { title: 'Experiência Exclusiva', description: 'Para quem busca o melhor' } },
      { id: 'price', type: 'price', enabled: true, order: 2, props: { value: 497.00, discount: 997.00 } },
      { id: 'form', type: 'form', enabled: true, order: 3, props: {} },
      { id: 'cta', type: 'cta', enabled: true, order: 4, props: { text: 'Quero Acesso VIP' } },
    ]
  },
  
  vibrant: {
    name: 'Vibrante',
    theme: {
      primaryColor: '#8B5CF6',
      secondaryColor: '#EC4899',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      font: 'Inter',
      radius: '20px',
    },
    components: [
      { id: 'header', type: 'header', enabled: true, order: 0, props: { title: 'Oferta Imperdível' } },
      { id: 'offer', type: 'offer', enabled: true, order: 1, props: { title: 'Transforme Sua Vida Hoje', description: 'Resultados comprovados por milhares de clientes' } },
      { id: 'price', type: 'price', enabled: true, order: 2, props: { value: 147.00, discount: 297.00 } },
      { id: 'form', type: 'form', enabled: true, order: 3, props: {} },
      { id: 'cta', type: 'cta', enabled: true, order: 4, props: { text: 'Sim! Eu Quero Transformar' } },
    ]
  },
  
  professional: {
    name: 'Profissional',
    theme: {
      primaryColor: '#2563EB',
      secondaryColor: '#1e40af',
      backgroundColor: '#f8fafc',
      textColor: '#0f172a',
      font: 'Inter',
      radius: '8px',
    },
    components: [
      { id: 'header', type: 'header', enabled: true, order: 0, props: { title: 'Solução Empresarial' } },
      { id: 'offer', type: 'offer', enabled: true, order: 1, props: { title: 'Software Profissional', description: 'Otimize seus processos e aumente produtividade' } },
      { id: 'price', type: 'price', enabled: true, order: 2, props: { value: 299.00 } },
      { id: 'form', type: 'form', enabled: true, order: 3, props: {} },
      { id: 'cta', type: 'cta', enabled: true, order: 4, props: { text: 'Começar Agora' } },
    ]
  },
};
