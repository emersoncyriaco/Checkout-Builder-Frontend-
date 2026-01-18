import { templates } from '../../data/templates';

export default function TemplateSelector({ onSelect }) {
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-800 mb-3">Templates</h3>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(templates).map(([key, template]) => (
          <button
            key={key}
            onClick={() => onSelect(template)}
            className="p-3 border-2 rounded-lg hover:border-blue-500 transition text-left group"
          >
            <div 
              className="w-full h-24 rounded mb-2 flex items-center justify-center text-xs font-medium"
              style={{ 
                backgroundColor: template.theme.backgroundColor,
                color: template.theme.textColor 
              }}
            >
              <div 
                className="px-4 py-2 rounded"
                style={{ 
                  backgroundColor: template.theme.primaryColor,
                  color: '#ffffff',
                  borderRadius: template.theme.borderRadius 
                }}
              >
                Preview
              </div>
            </div>
            <p className="font-medium text-sm text-gray-800">{template.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
