import { useState } from 'react';

function validateCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');
  
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let digit1 = 11 - (sum % 11);
  if (digit1 > 9) digit1 = 0;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i)) * (11 - i);
  }
  let digit2 = 11 - (sum % 11);
  if (digit2 > 9) digit2 = 0;

  return parseInt(cpf.charAt(9)) === digit1 && parseInt(cpf.charAt(10)) === digit2;
}

function formatCPF(value) {
  const cleaned = value.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,3})(\d{0,2})$/);
  if (match) {
    return [match[1], match[2], match[3], match[4]].filter(Boolean).join('.').replace(/\.(\d{2})$/, '-$1');
  }
  return value;
}

function formatPhone(value) {
  const cleaned = value.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
  if (match) {
    let formatted = '';
    if (match[1]) formatted += `(${match[1]}`;
    if (match[2]) formatted += `) ${match[2]}`;
    if (match[3]) formatted += `-${match[3]}`;
    return formatted;
  }
  return value;
}

export default function Step1Identification({ formData, onChange, onNext }) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (field, value) => {
    onChange({ [field]: value });
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'name':
        if (!value || value.trim().length < 3) {
          newErrors.name = 'Nome inválido';
        } else {
          delete newErrors.name;
        }
        break;
      
      case 'email':
        if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'E-mail inválido';
        } else {
          delete newErrors.email;
        }
        break;
      
      case 'phone':
        const cleanedPhone = value.replace(/\D/g, '');
        if (!cleanedPhone || cleanedPhone.length < 10) {
          newErrors.phone = 'Telefone inválido';
        } else {
          delete newErrors.phone;
        }
        break;
      
      case 'cpf':
        if (!validateCPF(value)) {
          newErrors.cpf = 'CPF inválido';
        } else {
          delete newErrors.cpf;
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const fields = ['name', 'email', 'phone', 'cpf'];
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 style={{ 
          fontSize: '22px', 
          fontWeight: '600', 
          color: '#1a1a1a',
          margin: 0,
          letterSpacing: '-0.5px'
        }}>
          Identifique-se
        </h2>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Nome e sobrenome */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#1a1a1a',
            marginBottom: '8px'
          }}>
            Nome e sobrenome
          </label>
          <input
            type="text"
            value={formData.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            placeholder="Nome e sobrenome"
            style={{
              width: '100%',
              height: '48px',
              padding: '0 16px',
              fontSize: '15px',
              color: '#1a1a1a',
              backgroundColor: '#f8f9fa',
              border: touched.name && errors.name ? '2px solid #dc3545' : '2px solid transparent',
              borderRadius: '8px',
              outline: 'none',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onFocus={(e) => {
              if (!touched.name || !errors.name) {
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.borderColor = 'var(--cor-primaria, #1a1a1a)';
              }
            }}
            onBlurCapture={(e) => {
              if (!touched.name || !errors.name) {
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.borderColor = 'transparent';
              }
            }}
          />
          {touched.name && errors.name && (
            <span style={{ 
              display: 'block', 
              fontSize: '13px', 
              color: '#dc3545', 
              marginTop: '6px' 
            }}>
              {errors.name}
            </span>
          )}
        </div>

        {/* E-mail */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#1a1a1a',
            marginBottom: '8px'
          }}>
            E-mail
          </label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="E-mail"
            style={{
              width: '100%',
              height: '48px',
              padding: '0 16px',
              fontSize: '15px',
              color: '#1a1a1a',
              backgroundColor: '#f8f9fa',
              border: touched.email && errors.email ? '2px solid #dc3545' : '2px solid transparent',
              borderRadius: '8px',
              outline: 'none',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onFocus={(e) => {
              if (!touched.email || !errors.email) {
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.borderColor = 'var(--cor-primaria, #1a1a1a)';
              }
            }}
            onBlurCapture={(e) => {
              if (!touched.email || !errors.email) {
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.borderColor = 'transparent';
              }
            }}
          />
          {touched.email && errors.email && (
            <span style={{ 
              display: 'block', 
              fontSize: '13px', 
              color: '#dc3545', 
              marginTop: '6px' 
            }}>
              {errors.email}
            </span>
          )}
        </div>

        {/* Telefone/WhatsApp */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#1a1a1a',
            marginBottom: '8px'
          }}>
            Telefone/WhatsApp
          </label>
          <input
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => handleChange('phone', formatPhone(e.target.value))}
            onBlur={() => handleBlur('phone')}
            placeholder="(21) 99999-9999"
            maxLength="15"
            style={{
              width: '100%',
              height: '48px',
              padding: '0 16px',
              fontSize: '15px',
              color: '#1a1a1a',
              backgroundColor: '#f8f9fa',
              border: touched.phone && errors.phone ? '2px solid #dc3545' : '2px solid transparent',
              borderRadius: '8px',
              outline: 'none',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onFocus={(e) => {
              if (!touched.phone || !errors.phone) {
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.borderColor = 'var(--cor-primaria, #1a1a1a)';
              }
            }}
            onBlurCapture={(e) => {
              if (!touched.phone || !errors.phone) {
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.borderColor = 'transparent';
              }
            }}
          />
          {touched.phone && errors.phone && (
            <span style={{ 
              display: 'block', 
              fontSize: '13px', 
              color: '#dc3545', 
              marginTop: '6px' 
            }}>
              {errors.phone}
            </span>
          )}
        </div>

        {/* CPF */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#1a1a1a',
            marginBottom: '8px'
          }}>
            CPF
          </label>
          <input
            type="text"
            value={formData.cpf || ''}
            onChange={(e) => handleChange('cpf', formatCPF(e.target.value))}
            onBlur={() => handleBlur('cpf')}
            placeholder="000.000.000-00"
            maxLength="14"
            style={{
              width: '100%',
              height: '48px',
              padding: '0 16px',
              fontSize: '15px',
              color: '#1a1a1a',
              backgroundColor: '#f8f9fa',
              border: touched.cpf && errors.cpf ? '2px solid #dc3545' : '2px solid transparent',
              borderRadius: '8px',
              outline: 'none',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onFocus={(e) => {
              if (!touched.cpf || !errors.cpf) {
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.borderColor = 'var(--cor-primaria, #1a1a1a)';
              }
            }}
            onBlurCapture={(e) => {
              if (!touched.cpf || !errors.cpf) {
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.borderColor = 'transparent';
              }
            }}
          />
          {touched.cpf && errors.cpf && (
            <span style={{ 
              display: 'block', 
              fontSize: '13px', 
              color: '#dc3545', 
              marginTop: '6px' 
            }}>
              {errors.cpf}
            </span>
          )}
        </div>

        {/* Botão Continuar */}
        <button 
          type="submit" 
          style={{ 
            width: '100%',
            height: '50px',
            marginTop: '8px',
            backgroundColor: 'var(--cor-primaria, #1a1a1a)',
            color: '#ffffff',
            fontSize: '15px',
            fontWeight: '600',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontFamily: 'inherit'
          }}
          onMouseEnter={(e) => e.target.style.opacity = '0.9'}
          onMouseLeave={(e) => e.target.style.opacity = '1'}
        >
          Continuar →
        </button>
      </form>
    </div>
  );
}
