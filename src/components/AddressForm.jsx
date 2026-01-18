import { useEffect } from 'react';
import API_BASE_URL from '../config/api';

const API_URL = API_BASE_URL;

function AddressForm({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const formatCEP = (value) => {
    let cleaned = value.replace(/\D/g, '');
    
    if (cleaned.length > 5) {
      cleaned = cleaned.substring(0, 5) + '-' + cleaned.substring(5, 8);
    }
    
    return cleaned;
  };

  useEffect(() => {
    const cepLimpo = data.cep.replace(/\D/g, '');
    
    if (cepLimpo.length === 8) {
      consultarCEP(cepLimpo);
    }
  }, [data.cep]);

  const consultarCEP = async (cep) => {
    try {
      const response = await fetch(`${API_URL}/api/cep/${cep}`);
      const endereco = await response.json();

      onChange({
        ...data,
        rua: endereco.rua,
        bairro: endereco.bairro,
        cidade: endereco.cidade,
        estado: endereco.estado
      });

    } catch (error) {
      console.log('Erro ao consultar CEP');
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">Endereço de Entrega</h2>
      
      <div className="form-group">
        <label className="form-label">CEP</label>
        <input
          type="text"
          className="form-input"
          placeholder="00000-000"
          maxLength="9"
          value={data.cep}
          onChange={(e) => handleChange('cep', formatCEP(e.target.value))}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Rua</label>
        <input
          type="text"
          className="form-input"
          placeholder="Nome da rua"
          value={data.rua}
          onChange={(e) => handleChange('rua', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Bairro</label>
        <input
          type="text"
          className="form-input"
          placeholder="Nome do bairro"
          value={data.bairro}
          onChange={(e) => handleChange('bairro', e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Cidade</label>
          <input
            type="text"
            className="form-input"
            placeholder="Cidade"
            value={data.cidade}
            onChange={(e) => handleChange('cidade', e.target.value)}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Estado</label>
          <input
            type="text"
            className="form-input"
            placeholder="UF"
            maxLength="2"
            value={data.estado}
            onChange={(e) => handleChange('estado', e.target.value.toUpperCase())}
          />
        </div>
      </div>
    </section>
  );
}

export default AddressForm;
