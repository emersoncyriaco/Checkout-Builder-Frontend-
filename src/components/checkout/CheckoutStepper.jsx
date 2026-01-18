export default function CheckoutStepper({ currentStep, totalSteps = 2 }) {
  const allSteps = [
    { id: 1, label: 'Identificação' },
    { id: 2, label: totalSteps === 3 ? 'Endereço' : 'Pagamento' },
    { id: 3, label: 'Pagamento' },
  ];

  const steps = totalSteps === 3 ? allSteps : allSteps.slice(0, 2);

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      padding: '24px 20px',
      marginBottom: '24px'
    }}>
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;

        return (
          <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Etapa */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px'
            }}>
              {/* Círculo */}
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: '700',
                backgroundColor: isCompleted || isActive ? 'var(--cor-primaria, #1a1a1a)' : '#e9ecef',
                color: isCompleted || isActive ? '#ffffff' : '#9ca3af',
                transition: 'all 0.3s ease'
              }}>
                {isCompleted ? (
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : step.id}
              </div>
              
              {/* Label */}
              <span style={{
                fontSize: '12px',
                fontWeight: isActive ? '600' : '500',
                color: isActive ? 'var(--cor-texto-principal, #1a1a1a)' : '#9ca3af',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease'
              }}>
                {step.label}
              </span>
            </div>

            {/* Linha de Conexão */}
            {index < steps.length - 1 && (
              <div style={{
                width: '40px',
                height: '2px',
                backgroundColor: isCompleted ? 'var(--cor-primaria, #1a1a1a)' : '#e9ecef',
                marginBottom: '24px',
                transition: 'all 0.3s ease'
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
