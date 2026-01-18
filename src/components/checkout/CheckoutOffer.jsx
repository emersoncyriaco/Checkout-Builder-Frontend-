export default function CheckoutOffer({ config, theme }) {
  const { title, description, image } = config.props;

  return (
    <div className="mb-6">
      {image && (
        <div className="mb-4">
          <img 
            src={image} 
            alt={title} 
            className="w-full rounded-lg object-cover max-h-64"
            style={{ borderRadius: theme.borderRadius }}
          />
        </div>
      )}
      <h2 className="text-2xl font-bold mb-2" style={{ color: theme.textColor }}>
        {title}
      </h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
