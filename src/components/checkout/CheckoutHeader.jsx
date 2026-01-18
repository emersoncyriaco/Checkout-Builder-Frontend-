export default function CheckoutHeader({ config, theme }) {
  const { title, subtitle } = config.props;

  return (
    <div className="text-center mb-8">
      <h1 
        className="text-3xl font-bold mb-2" 
        style={{ color: theme.primaryColor }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="text-gray-600 text-sm">{subtitle}</p>
      )}
    </div>
  );
}
