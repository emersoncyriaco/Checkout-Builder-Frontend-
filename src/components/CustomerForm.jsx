function CustomerForm({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const formatTelefone = (value) => {
    let cleaned = value.replace(/\D/g, '');
    
    if (cleaned.length > 11) {
      cleaned = cleaned.substring(0, 11);
    }

    if (cleaned.length > 6) {
      return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 7)}-${cleaned.substring(7)}`;
    } else if (cleaned.length > 2) {
      return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2)}`;
    } else if (cleaned.length > 0) {
      return `(${cleaned}`;
    }
    return cleaned;
  };

  const formatCPF = (value) => {
    let cleaned = value.replace(/\D/g, '');
    
    if (cleaned.length > 11) {
      cleaned = cleaned.substring(0, 11);
    }

    if (cleaned.length > 9) {
      return `${cleaned.substring(0, 3)}.${cleaned.substring(3, 6)}.${cleaned.substring(6, 9)}-${cleaned.substring(9)}`;
    } else if (cleaned.length > 6) {
      return `${cleaned.substring(0, 3)}.${cleaned.substring(3, 6)}.${cleaned.substring(6)}`;
    } else if (cleaned.length > 3) {
      return `${cleaned.substring(0, 3)}.${cleaned.substring(3)}`;
    }
    return cleaned;
  };

  return (
    <section className="section">
      <h2 className="section-title">Dados do Cliente</h2>
      
      <div className="form-group">
        <label className="form-label">Nome completo</label>
        <input
          type="text"
          className="form-input"
          placeholder="Digite seu nome"
          value={data.nome}
          onChange={(e) => handleChange('nome', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Telefone</label>
        <input
          type="tel"
          className="form-input"
          placeholder="(00) 00000-0000"
          value={data.telefone}
          onChange={(e) => handleChange('telefone', formatTelefone(e.target.value))}
        />
      </div>

      <div className="form-group">
        <label className="form-label">E-mail</label>
        <input
          type="email"
          className="form-input"
          placeholder="seuemail@exemplo.com"
          value={data.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">CPF</label>
        <input
          type="text"
          className="form-input"
          placeholder="000.000.000-00"
          value={data.cpf}
          onChange={(e) => handleChange('cpf', formatCPF(e.target.value))}
        />
      </div>
    </section>
  );
}

export default CustomerForm;
