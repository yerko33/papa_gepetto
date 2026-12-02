import { ArrowUpRight, MessageCircle } from 'lucide-react';

interface HeroSectionProps {
  onOpenSpecialOrder: () => void;
}

const MARQUEE_GALLERY = [
  {
    src: '/src/assets/images/cama_montessori_madera_1796092802250.jpg',
    alt: 'Cama Montessori de madera natural con barandas redondeadas',
    label: 'Cama Montessori',
  },
  {
    src: '/src/assets/images/torre_aprendizaje_madera_1796092802313.jpg',
    alt: 'Torre de aprendizaje regulable de madera',
    label: 'Torre de Aprendizaje',
  },
  {
    src: '/src/assets/images/movimiento_pikler_madera_1796092804855.jpg',
    alt: 'Triángulo y arco Pikler de madera artesanal',
    label: 'Movimiento Pikler',
  },
  {
    src: '/src/assets/images/cocinita_madera_artesanal_1796092803699.jpg',
    alt: 'Cocinita infantil de madera con pintura al agua',
    label: 'Cocinita de Madera',
  },
  {
    src: '/src/assets/images/taller_familiar_carpinteria_1796092804994.jpg',
    alt: 'Carpintería familiar artesanal en madera',
    label: 'Hecho en Taller',
  },
];

const CRAFT_FEATURES = [
  'Maderas seleccionadas',
  'Cantos redondeados',
  'Barnices no tóxicos',
  'Envíos a todo Chile',
];

export function HeroSection({ onOpenSpecialOrder }: HeroSectionProps) {
  return (
    <section id="inicio" className="pt-4 sm:pt-6 pb-14 sm:pb-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        {/* Archivanta-style Full-Bleed Architectural Hero Frame */}
        <div className="relative w-full h-[56vh] min-h-[380px] max-h-[620px] rounded-2xl overflow-hidden bg-[#2C241E]">
          <img
            src="/src/assets/images/hero_montessori_bedroom_1796092801940.jpg"
            alt="Dormitorio infantil Montessori con cama casita y torre de aprendizaje hechas a mano en madera natural"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />

          {/* Measured dual scrims for crystal-clear contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#2C241E]/70 via-[#2C241E]/10 to-[#2C241E]/75 pointer-events-none"
            aria-hidden="true"
          />

          {/* Monumental Archivanta-style Display Masthead */}
          <div className="absolute inset-x-0 top-6 sm:top-10 px-4 text-center pointer-events-none">
            <p className="font-display text-[clamp(3.25rem,11vw,9.5rem)] font-bold uppercase tracking-tight leading-[0.88] text-[#FAF7F2] drop-shadow-sm select-none">
              PAPÁ GEPETTO
            </p>
          </div>

          {/* Bottom anchor kicker inside hero frame */}
          <div className="absolute inset-x-0 bottom-5 sm:bottom-8 px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-xs sm:text-sm font-medium text-[#FAF7F2]/95 tracking-wide max-w-md">
              Fabricación artesanal en madera · A pedido y para centros educativos
            </p>
            <div className="hidden md:flex items-center gap-3 text-xs text-[#FAF7F2]/90">
              {CRAFT_FEATURES.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Archivanta-style Bottom Split: Marquee Strip (Left) + H1 & CTAs (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Smooth Horizontal Thumbnail Marquee */}
          <div className="lg:col-span-6 overflow-hidden rounded-2xl relative">
            <div className="animate-marquee gap-4 pr-4">
              {[...MARQUEE_GALLERY, ...MARQUEE_GALLERY].map((item, index) => (
                <a
                  key={`${item.label}-${index}`}
                  href="#catalogo"
                  className="relative w-44 sm:w-52 h-32 sm:h-36 rounded-xl overflow-hidden shrink-0 bg-[#EFE8DC] border border-[#E5DDD0] group"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C241E]/80 to-transparent px-3 py-2">
                    <span className="text-xs font-medium text-[#FAF7F2]">
                      {item.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Editorial H1, Subtitle & Dual CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold uppercase leading-[1.04] tracking-tight text-[#2C241E] text-balance">
              Mobiliario Montessori y juegos de madera hechos a mano para acompañar su crecimiento
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A4D42] max-w-xl">
              Diseñamos camas Montessori, torres de aprendizaje, sets Pikler y juegos didácticos seguros, duraderos y hechos con cariño en nuestro taller familiar.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF7F2] bg-[#C96B4B] hover:bg-[#B45A3C] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C96B4B]"
              >
                <span>Explorar catálogo</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenSpecialOrder}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#2C241E] bg-[#F2ECE1] hover:bg-[#E6DEC9] border border-[#DCD2C2] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
              >
                <MessageCircle className="w-4 h-4 text-[#4A6B5D] shrink-0" aria-hidden="true" />
                <span>Cotizar un pedido especial</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
