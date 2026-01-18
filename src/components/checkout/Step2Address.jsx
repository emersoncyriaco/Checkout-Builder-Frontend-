import { useState } from 'react';

export default function Step2Address({ formData, onChange, onNext, onBack }) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loadingCep, setLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (field, value) => {
    onChange({ [field]: value });
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setFocusedField(null);
    validateField(field, formData[field]);
  };

  const handleFocus = (field) => {
    setFocusedField(field);
  };

  const validateField = (field, value) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'cep':
        const cleanedCep = value.replace(/\D/g, '');
        if (!cleanedCep || cleanedCep.length !== 8) {
          newErrors.cep = 'CEP inválido';
        } else {
          delete newErrors.cep;
        }
        break;
      
      case 'street':
        if (!value || value.trim().length < 3) {
          newErrors.street = 'Rua inválida';
        } else {
          delete newErrors.street;
        }
        break;
      
      case 'number':
        if (!value || value.trim().length === 0) {
          newErrors.number = 'Número obrigatório';
        } else {
          delete newErrors.number;
        }
        break;
      
      case 'neighborhood':
        if (!value || value.trim().length < 2) {
          newErrors.neighborhood = 'Bairro inválido';
        } else {
          delete newErrors.neighborhood;
        }
        break;
      
      case 'city':
        if (!value || value.trim().length < 2) {
          newErrors.city = 'Cidade inválida';
        } else {
          delete newErrors.city;
        }
        break;
      
      case 'state':
        if (!value || value.length !== 2) {
          newErrors.state = 'Estado inválido';
        } else {
          delete newErrors.state;
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const fetchCep = async (cep) => {
    const cleanedCep = cep.replace(/\D/g, '');
    
    if (cleanedCep.length !== 8) return;

    setLoadingCep(true);
    setCepError('');

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`);
      const data = await res.json();

      if (data.erro) {
        setCepError('CEP não encontrado');
        setLoadingCep(false);
        return;
      }

      onChange({
        street: data.logradouro || '',
        neighborhood: data.bairro || '',
        city: data.localidade || '',
        state: data.uf || '',
      });

      setCepError('');
    } catch (error) {
      setCepError('Erro ao buscar CEP');
      console.error('Erro ViaCEP:', error);
    } finally {
      setLoadingCep(false);
    }
  };

  const handleCepBlur = () => {
    handleBlur('cep');
    if (formData.cep) {
      fetchCep(formData.cep);
    }
  };

  const formatCep = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{0,5})(\d{0,3})$/);
    if (match) {
      return match[2] ? `${match[1]}-${match[2]}` : match[1];
    }
    return value;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const fields = ['cep', 'street', 'number', 'neighborhood', 'city', 'state'];
    let isValid = true;
    
    fields.forEach(field => {
      setTouched(prev => ({ ...prev, [field]: true }));
      if (!validateField(field, formData[field])) {
        isValid = false;
      }
    });

    if (isValid) {
      onNext();
    }
  };

  const getInputStyle = (field) => {
    const isFocused = focusedField === field;
    const hasError = touched[field] && errors[field];
    
    return {
      width: '100%',
      height: '48px',
      padding: '0 16px',
      fontSize: '15px',
      fontWeight: '400',
      color: '#1a1a1a',
      backgroundColor: isFocused ? '#ffffff' : '#f8f9fa',
      border: hasError ? '2px solid #dc3545' : isFocused ? '2px solid var(--cor-primaria, #1a1a1a)' : '2px solid transparent',
      borderRadius: '8px',
      outline: 'none',
      transition: 'all 0.2s ease',
      fontFamily: 'inherit'
    };
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '32px 24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      border: '1px solid #f1f3f5'
    }}>
      {/* Cabeçalho */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        marginBottom: '28px' 
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: 'var(--cor-primaria, #1a1a1a)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <svg width="20" height="20" fill="none" stroke="#ffffff" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h2 style={{ 
          fontSize: '22px', 
          fontWeight: '600', 
          color: '#1a1a1a',
          margin: 0,
          letterSpacing: '-0.5px'
        }}>
          Endereço de Entrega
        </h2>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* CEP */}
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '14px', 
            fontWeight: '500', 
            color: '#495057', 
            marginBottom: '8px' 
          }}>
            CEP
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={formData.cep || ''}
              onChange={(e) => handleChange('cep', formatCep(e.target.value))}
              onFocus={() => handleFocus('cep')}
              onBlur={handleCepBlur}
              placeholder="00000-000"
              maxLength="9"
              disabled={loadingCep}
              style={getInputStyle('cep')}
            />
            {loadingCep && (
              <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                <div style={{ width: '16px', height: '16px', border: '2px solid var(--cor-primaria)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              </div>
            )}
          </div>
          {cepError && (
            <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
              {cepError}
            </span>
          )}
          {touched.cep && errors.cep && !cepError && (
            <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
              {errors.cep}
            </span>
          )}
        </div>

        {/* Rua */}
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '14px', 
            fontWeight: '500', 
            color: '#495057', 
            marginBottom: '8px' 
          }}>
            Rua / Logradouro
          </label>
          <input
            type="text"
            value={formData.street || ''}
            onChange={(e) => handleChange('street', e.target.value)}
            onFocus={() => handleFocus('street')}
            onBlur={() => handleBlur('street')}
            placeholder="Nome da rua"
            style={getInputStyle('street')}
          />
          {touched.street && errors.street && (
            <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
              {errors.street}
            </span>
          )}
        </div>

        {/* Número e Complemento */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#495057', 
              marginBottom: '8px' 
            }}>
              Número
            </label>
            <input
              type="text"
              value={formData.number || ''}
              onChange={(e) => handleChange('number', e.target.value)}
              onFocus={() => handleFocus('number')}
              onBlur={() => handleBlur('number')}
              placeholder="123"
              style={getInputStyle('number')}
            />
            {touched.number && errors.number && (
              <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
                {errors.number}
              </span>
            )}
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#495057', 
              marginBottom: '8px' 
            }}>
              Complemento
            </label>
            <input
              type="text"
              value={formData.complement || ''}
              onChange={(e) => handleChange('complement', e.target.value)}
              onFocus={() => handleFocus('complement')}
              onBlurCapture={() => setFocusedField(null)}
              placeholder="Apto, bloco..."
              style={getInputStyle('complement')}
            />
          </div>
        </div>

        {/* Bairro */}
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '14px', 
            fontWeight: '500', 
            color: '#495057', 
            marginBottom: '8px' 
          }}>
            Bairro
          </label>
          <input
            type="text"
            value={formData.neighborhood || ''}
            onChange={(e) => handleChange('neighborhood', e.target.value)}
            onFocus={() => handleFocus('neighborhood')}
            onBlur={() => handleBlur('neighborhood')}
            placeholder="Nome do bairro"
            style={getInputStyle('neighborhood')}
          />
          {touched.neighborhood && errors.neighborhood && (
            <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
              {errors.neighborhood}
            </span>
          )}
        </div>

        {/* Cidade e Estado */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#495057', 
              marginBottom: '8px' 
            }}>
              Cidade
            </label>
            <input
              type="text"
              value={formData.city || ''}
              onChange={(e) => handleChange('city', e.target.value)}
              onFocus={() => handleFocus('city')}
              onBlur={() => handleBlur('city')}
              placeholder="Cidade"
              style={getInputStyle('city')}
            />
            {touched.city && errors.city && (
              <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
                {errors.city}
              </span>
            )}
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#495057', 
              marginBottom: '8px' 
            }}>
              UF
            </label>
            <input
              type="text"
              value={formData.state || ''}
              onChange={(e) => handleChange('state', e.target.value.toUpperCase())}
              onFocus={() => handleFocus('state')}
              onBlur={() => handleBlur('state')}
              placeholder="SP"
              maxLength="2"
              style={getInputStyle('state')}
            />
            {touched.state && errors.state && (
              <span style={{ display: 'block', fontSize: '13px', color: '#dc3545', marginTop: '6px' }}>
                {errors.state}
              </span>
            )}
          </div>
        </div>

        {/* Botões */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button 
            type="button" 
            onClick={onBack}
            style={{
              height: '50px',
              padding: '0 24px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#495057',
              backgroundColor: '#f8f9fa',
              border: '2px solid #e9ecef',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit',
              flexShrink: 0
            }}
          >
            ← Voltar
          </button>
          <button 
            type="submit"
            style={{
              flex: 1,
              height: '50px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#ffffff',
              backgroundColor: 'var(--cor-primaria, #1a1a1a)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
          >
            Continuar para Pagamento
          </button>
        </div>
      </form>
    </div>
  );
}
