import { templates } from '../data/templates';

export default function TemplateGallery({ onSelect, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[85vh] overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-2xl font-bold">Escolha um Template</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[70vh]">
          <div className="grid grid-cols-2 gap-6">
            {Object.entries(templates).map(([key, template]) => (
              <div key={key} className="border rounded-lg overflow-hidden hover:border-blue-500 transition cursor-pointer"
                   onClick={() => onSelect(template)}>
                <div className="h-64 p-6 flex items-center justify-center"
                     style={{ 
                       backgroundColor: template.theme.backgroundColor,
                       color: template.theme.textColor 
                     }}>
                  <div className="w-full max-w-sm space-y-4">
                    {template.components.slice(0, 3).map((comp, i) => (
                      <div key={i}>
                        {comp.type === 'header' && (
                          <div className="text-center">
                            <div className="text-xl font-bold" 
                                 style={{ color: template.theme.primaryColor }}>
                              {comp.props.title}
                            </div>
                          </div>
                        )}
                        {comp.type === 'offer' && (
                          <div>
                            <div className="font-bold text-sm mb-1">{comp.props.title}</div>
                            <div className="text-xs opacity-70">{comp.props.description}</div>
                          </div>
                        )}
                        {comp.type === 'price' && (
                          <div className="p-3 bg-gray-50 bg-opacity-50 rounded"
                               style={{ borderRadius: template.theme.radius }}>
                            <span className="text-lg font-bold" 
                                  style={{ color: template.theme.primaryColor }}>
                              R$ {comp.props.value.toFixed(2)}
                            </span>
                            {comp.props.discount && (
                              <span className="text-sm opacity-50 ml-2 line-through">
                                R$ {comp.props.discount.toFixed(2)}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    <button className="w-full py-2 text-white text-sm font-bold rounded"
                            style={{ 
                              backgroundColor: template.theme.primaryColor,
                              borderRadius: template.theme.radius 
                            }}>
                      Botão
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border-t">
                  <h3 className="font-bold text-center">{template.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
