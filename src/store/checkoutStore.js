import { create } from 'zustand';
import { defaultCheckoutConfig } from '../utils/schemas';

export const useCheckoutStore = create((set) => ({
  config: defaultCheckoutConfig,
  
  updateTheme: (theme) => set((state) => ({
    config: { ...state.config, theme: { ...state.config.theme, ...theme } }
  })),
  
  updateComponent: (id, props) => set((state) => ({
    config: {
      ...state.config,
      components: state.config.components.map(c => 
        c.id === id ? { ...c, props: { ...c.props, ...props } } : c
      )
    }
  })),
  
  toggleComponent: (id) => set((state) => ({
    config: {
      ...state.config,
      components: state.config.components.map(c =>
        c.id === id ? { ...c, enabled: !c.enabled } : c
      )
    }
  })),
  
  reorderComponents: (components) => set((state) => ({
    config: { ...state.config, components }
  })),
  
  loadConfig: (config) => set({ config }),
  
  updateProduct: (product) => set((state) => ({
    config: { ...state.config, product: { ...state.config.product, ...product } }
  })),

  updateSettings: (settings) => set((state) => ({
    config: { ...state.config, settings: { ...state.config.settings, ...settings } }
  })),
  
  saveConfig: async () => {
    const state = useCheckoutStore.getState();
    const { config } = state;
    
    try {
      const payload = {
        name: config.name || 'Novo Checkout',
        theme: {
          name: 'Custom',
          colors: {
            primary: config.theme.primaryColor || '#E63462',
            secondary: config.theme.secondaryColor || '#1a1a1a',
            accent: config.theme.primaryColor || '#E63462',
            buttonBackground: config.theme.buttonColor || config.theme.primaryColor || '#E63462',
            buttonText: config.theme.buttonTextColor || '#ffffff',
            background: config.theme.backgroundColor || '#ffffff',
            text: config.theme.textColor || '#333333',
            border: '#e0e0e0'
          }
        },
        template: config.template || 'modern',
        product: {
          name: config.product.name || 'Produto',
          description: config.product.description || 'Descrição do produto',
          price: config.product.price || 97.00,
          image: config.product.image || '',
        },
        settings: {
          checkoutType: config.settings?.checkoutType || '2-step'
        }
      };

      const url = config.id 
        ? `http://localhost:4000/api/builder/${config.id}`
        : 'http://localhost:4000/api/builder';
      
      const res = await fetch(url, {
        method: config.id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      
      if (data.success) {
        set((s) => ({ 
          config: { 
            ...s.config, 
            id: data.checkout._id,
            slug: data.checkout.slug,
          } 
        }));
        return data;
      }
      throw new Error(data.error || 'Erro ao salvar checkout');
    } catch (error) {
      console.error('Erro ao salvar:', error);
      throw error;
    }
  },
}));
