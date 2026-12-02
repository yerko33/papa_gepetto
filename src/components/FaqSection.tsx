import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/products';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqSectionProps {
  onOpenSpecialOrder: () => void;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'plazos',
    question: '¿Cuáles son los plazos de fabricación?',
    answer:
      'Como fabricamos cada pieza a pedido en nuestro taller, el plazo habitual es de 7 a 15 días hábiles según el modelo (los juegos didácticos y cajas grabadas suelen estar listos en 3 a 7 días hábiles). Al cotizar por WhatsApp te confirmamos la fecha exacta de entrega disponible.',
  },
  {
    id: 'envios',
    question: '¿Hacen envíos a regiones?',
    answer:
      'Sí, despachamos a todo Chile. En la Región Metropolitana coordinamos entrega directa o retiro en taller; para regiones enviamos cuidadosamente embalado por Starken, Chilexpress o transporte de carga por pagar según el volumen del mueble.',
  },
  {
    id: 'personalizados',
    question:
      '¿Trabajan medidas personalizadas o pedidos para jardines infantiles / centros terapéuticos?',
    answer:
      'Sí. Adaptamos altos de barandas, tamaños de colchón, colores al agua y grabados con nombre. Además preparamos cotizaciones formales por volumen para jardines infantiles, salas cuna y centros de terapia ocupacional en todo el país.',
  },
  {
    id: 'reserva',
    question: '¿Cómo se reserva un pedido?',
    answer:
      'Escríbenos directo por WhatsApp desde el botón de cualquier producto para revisar terminaciones, medidas y envío. Una vez confirmados los detalles, se reserva el cupo en taller con un abono del 50% y el saldo se paga al momento de la entrega o despacho.',
  },
];

export function FaqSection({ onOpenSpecialOrder }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const directChatUrl = buildWhatsAppUrl(
    'Hola Papá Gepetto, tengo una consulta antes de encargar un producto.'
  );

  return (
    <>
      {/* Archivanta-style 2-column FAQ Section */}
      <section
        id="preguntas"
        className="py-16 sm:py-24 bg-[#F2ECE1] border-t border-[#E5DDD0]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-medium text-[#8C6846] mb-2">
                Dudas frecuentes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-tight leading-[1.02] text-[#2C241E] text-balance">
                Preguntas Frecuentes
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5A4D42] leading-relaxed max-w-md">
                Respuestas claras sobre nuestros tiempos de fabricación, despachos a regiones y proyectos especiales.
              </p>

              <a
                href={directChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#4A6B5D] hover:text-[#2C241E] underline-offset-4 hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>¿Otra pregunta? Escríbenos directo por WhatsApp</span>
              </a>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#D7CCBB] border-y border-[#D7CCBB]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-1">
                    <button
                      type="button"
                      onClick={() => handleToggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
                    >
                      <span className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight text-[#2C241E] group-hover:text-[#C96B4B] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6B5D50] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#C96B4B]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-5 pr-8 text-sm sm:text-base text-[#5A4D42] leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Archivanta-style Closing CTA Band */}
      <section className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E5DDD0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-[#EFE8DC] border border-[#DFD5C5] px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#4A6B5D] mb-2">
                Hablemos de tu idea
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-tight leading-[1.02] text-[#2C241E] text-balance">
                Construyamos espacios cálidos y seguros para crecer juntos
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={directChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#4A6B5D] hover:bg-[#3C584C] rounded-lg transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onOpenSpecialOrder}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#2C241E] bg-[#FAF7F2] hover:bg-white border border-[#D7CCBB] rounded-lg transition-colors min-h-[44px] cursor-pointer"
              >
                Armar pedido especial
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
