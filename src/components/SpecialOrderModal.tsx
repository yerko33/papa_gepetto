import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/products';

interface SpecialOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PROJECT_TYPES = [
  'Mobiliario a medida para el hogar',
  'Equipamiento para jardín infantil o sala cuna',
  'Implementación para centro de terapia ocupacional',
  'Regalo o recuerdo grabado por mayor',
];

export function SpecialOrderModal({ isOpen, onClose }: SpecialOrderModalProps) {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [cityRegion, setCityRegion] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const messageLines = [
    'Hola Papá Gepetto, quiero cotizar un *pedido especial*:',
    `• Tipo de proyecto: ${projectType}`,
  ];
  if (cityRegion.trim()) {
    messageLines.push(`• Comuna / Región de envío: ${cityRegion.trim()}`);
  }
  if (details.trim()) {
    messageLines.push(`• Detalles o medidas: ${details.trim()}`);
  }
  messageLines.push('¿Podríamos revisarlo juntos para ver plazos y presupuesto? ¡Muchas gracias!');
  const message = messageLines.join('\n');
  const whatsAppUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2C241E]/55 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="special-order-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-[#FAF7F2] rounded-2xl border border-[#DCD2C2] shadow-2xl p-6 sm:p-8 my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario de pedido especial"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#F2ECE1] text-[#2C241E] border border-[#DCD2C2] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium text-[#8C6846]">
          Fabricación a medida en Chile
        </p>
        <h3
          id="special-order-title"
          className="mt-1 font-display text-2xl font-semibold text-[#2C241E] pr-8"
        >
          Cotizar un pedido especial
        </h3>
        <p className="mt-2 text-sm text-[#5A4D42] leading-relaxed">
          Cuéntanos qué necesitas y armamos el mensaje directo para conversar con nuestro taller por WhatsApp.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <span className="block text-xs font-semibold text-[#2C241E] mb-2">
              ¿Qué tipo de proyecto buscas?
            </span>
            <div className="space-y-2">
              {PROJECT_TYPES.map((type) => {
                const active = projectType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-white border-[#2C241E] text-[#2C241E] font-medium'
                        : 'bg-[#F2ECE1]/70 border-[#DCD2C2] text-[#5A4D42] hover:bg-white'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="special-region-input"
              className="block text-xs font-semibold text-[#2C241E] mb-1.5"
            >
              Comuna o región en Chile
            </label>
            <input
              id="special-region-input"
              type="text"
              value={cityRegion}
              onChange={(e) => setCityRegion(e.target.value)}
              placeholder="Ej. Ñuñoa, Santiago / Concepción / Puerto Varas"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD2C2] rounded-lg text-[#2C241E] placeholder:text-[#8C7D6F] focus:outline-none focus:border-[#4A6B5D]"
            />
          </div>

          <div>
            <label
              htmlFor="special-details-input"
              className="block text-xs font-semibold text-[#2C241E] mb-1.5"
            >
              Medidas, cantidad o idea del proyecto
            </label>
            <textarea
              id="special-details-input"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Ej. Necesitamos 3 estantes bajos Montessori de 120 cm y un set Pikler para sala de terapia..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD2C2] rounded-lg text-[#2C241E] placeholder:text-[#8C7D6F] focus:outline-none focus:border-[#4A6B5D]"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#F2ECE1] border border-[#E5DDD0]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-semibold text-[#5A4D42]">
                Resumen listo para WhatsApp
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#4A6B5D] hover:text-[#2C241E] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#4A3F35] whitespace-pre-line leading-relaxed">
              {message.replace(/\*/g, '')}
            </p>
          </div>

          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-medium text-[#FAF7F2] bg-[#C96B4B] hover:bg-[#B45A3C] rounded-lg transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Enviar cotización por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
