import { useState } from 'react';

export default function CheckoutForm({ config, theme, onSubmit }) {
  const { fields } = config.props;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
  };

  const fieldLabels = {
    name: 'Nome completo',
    email: 'E-mail',
    phone: 'Telefone',
    cpf: 'CPF',
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="space-y-4">
        {fields.map((field) => (
          <input
            key={field}
            type={field === 'email' ? 'email' : 'text'}
            placeholder={fieldLabels[field]}
            value={formData[field]}
            onChange={(e) => handleChange(field, e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50"
            style={{ 
              borderRadius: theme.borderRadius,
              borderColor: '#e5e7eb'
            }}
            required
          />
        ))}
      </div>
    </form>
  );
}
