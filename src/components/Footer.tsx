import { Instagram, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  WORKSHOP_INSTAGRAM_HANDLE,
  WORKSHOP_INSTAGRAM_URL,
} from '../data/products';

export function Footer() {
  const whatsAppHref = buildWhatsAppUrl(
    'Hola Papá Gepetto, vengo desde la web y me gustaría hacer una consulta sobre sus productos.'
  );

  return (
    <>
      <footer className="bg-[#2C241E] text-[#FAF7F2] pt-16 pb-10 border-t border-[#3E332B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#44382F]">
            <div className="md:col-span-5">
              <p className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-[#FAF7F2]">
                Papá Gepetto · Taller de Madera
              </p>
              <p className="mt-3 text-sm text-[#D6CBBF] leading-relaxed max-w-sm">
                Carpintería infantil familiar hecha en Chile. Mobiliario Montessori, movimiento Pikler y juegos didácticos seguros, fabricados a pedido con dedicación artesanal.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C89B6E]">
                Secciones
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E5DDD0]">
                <li>
                  <a href="#el-taller" className="hover:text-white transition-colors">
                    Historia familiar
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="hover:text-white transition-colors">
                    Catálogo artesanal
                  </a>
                </li>
                <li>
                  <a href="#seguridad" className="hover:text-white transition-colors">
                    Seguridad y envíos
                  </a>
                </li>
                <li>
                  <a href="#preguntas" className="hover:text-white transition-colors">
                    Preguntas frecuentes
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C89B6E]">
                Contacto directo
              </p>
              <div className="mt-4 space-y-3.5 text-sm text-[#E5DDD0]">
                <a
                  href={WORKSHOP_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C89B6E]" aria-hidden="true" />
                  <span>Instagram {WORKSHOP_INSTAGRAM_HANDLE}</span>
                </a>
                <div>
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#4A6B5D] hover:bg-[#3C584C] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Cotizar por WhatsApp</span>
                  </a>
                </div>
                <p className="text-xs text-[#B5A89A]">
                  Despachos en Santiago y envíos embalados a regiones en todo Chile.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5A89A]">
            <p>© {new Date().getFullYear()} Papá Gepetto · Taller familiar de carpintería infantil en Chile.</p>
            <p>Valores referenciales en pesos chilenos sujetos a medidas y personalización.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp con Papá Gepetto"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#FAF7F2] bg-[#4A6B5D] hover:bg-[#3C584C] rounded-full shadow-lg border border-[#FAF7F2]/15 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </>
  );
}
