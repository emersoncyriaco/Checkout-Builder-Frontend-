export default function CheckoutPrice({ config, theme }) {
  const { value, discount, label, showInstallments } = config.props;
  const installments = Math.floor(value / 12);

  return (
    <div 
      className="mb-6 p-6 bg-gray-50 rounded-lg"
      style={{ 
        borderRadius: theme.borderRadius,
        backgroundColor: theme.backgroundColor === '#ffffff' ? '#f9fafb' : theme.backgroundColor 
      }}
    >
      <div className="flex items-center gap-4 mb-2">
        {discount && (
          <span className="text-xl text-gray-400 line-through">
            {label || 'De'} R$ {discount.toFixed(2)}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-sm text-gray-600">Por apenas</span>
        <span 
          className="text-4xl font-bold" 
          style={{ color: theme.primaryColor }}
        >
          R$ {value.toFixed(2)}
        </span>
      </div>
      {showInstallments && installments > 1 && (
        <p className="text-sm text-gray-500 mt-2">
          ou 12x de R$ {installments.toFixed(2)} sem juros
        </p>
      )}
    </div>
  );
}
