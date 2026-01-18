export default function CheckoutCTA({ config, theme, onClick }) {
  const { text, icon } = config.props;

  return (
    <button
      type="submit"
      onClick={onClick}
      className="w-full py-4 rounded-lg text-white font-bold text-lg transition-all hover:opacity-90 active:scale-[0.98]"
      style={{ 
        backgroundColor: theme.buttonColor || theme.primaryColor,
        color: theme.buttonTextColor || '#ffffff',
        borderRadius: theme.borderRadius 
      }}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </button>
  );
}
