import CheckoutHeader from '../components/checkout/CheckoutHeader';
import CheckoutOffer from '../components/checkout/CheckoutOffer';
import CheckoutPrice from '../components/checkout/CheckoutPrice';
import CheckoutForm from '../components/checkout/CheckoutForm';
import CheckoutCTA from '../components/checkout/CheckoutCTA';

const componentMap = {
  header: CheckoutHeader,
  offer: CheckoutOffer,
  price: CheckoutPrice,
  form: CheckoutForm,
  cta: CheckoutCTA,
};

export const renderCheckoutComponent = (component, theme, handlers = {}) => {
  const Component = componentMap[component.type];
  
  if (!Component) {
    console.warn(`Component type "${component.type}" not found`);
    return null;
  }

  return (
    <Component 
      key={component.id}
      config={component}
      theme={theme}
      {...handlers}
    />
  );
};

export const getEnabledComponents = (components) => {
  return components
    .filter(c => c.enabled)
    .sort((a, b) => a.order - b.order);
};
