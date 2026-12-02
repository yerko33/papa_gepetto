import { ArrowUpRight } from 'lucide-react';
import { WORKSHOP_INSTAGRAM_HANDLE, WORKSHOP_INSTAGRAM_URL } from '../data/products';

interface FamilyStorySectionProps {
  onOpenSpecialOrder: () => void;
}

const WORKSHOP_METRICS = [
  { value: '11+', label: 'Modelos artesanales en catálogo' },
  { value: '100%', label: 'Madera natural y terminación al agua' },
  { value: '7–15', label: 'Días hábiles de fabricación a pedido' },
  { value: '16', label: 'Regiones con despacho embalado en Chile' },
];

export function FamilyStorySection({ onOpenSpecialOrder }: FamilyStorySectionProps) {
  return (
    <section
      id="el-taller"
      className="py-16 sm:py-24 border-t border-[#E5DDD0] bg-[#FAF7F2]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Archivanta-style heading + workshop metrics */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#8C6846] mb-3">
                Historia Familiar · Detrás de Papá Gepetto
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-tight leading-[1.02] text-[#2C241E] text-balance">
                Carpintería infantil nacida en familia, entre virutas, juegos y madera noble
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-8 pt-8 border-t border-[#E5DDD0]">
              {WORKSHOP_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-4xl sm:text-5xl font-semibold text-[#2C241E] tabular-nums leading-none">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#5A4D42] leading-snug max-w-[20ch]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial narrative + documentary photo */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-4 text-sm sm:text-base text-[#5A4D42] leading-relaxed lg:text-right lg:ml-auto max-w-xl">
              <p>
                Papá Gepetto nació haciendo muebles bajos y juegos de madera para nuestros propios hijos, buscando materiales nobles, duraderos y libres de plásticos descartables.
              </p>
              <p>
                De ese primer banco familiar crecimos hacia ferias artesanales en Chile, colaboraciones con jardines infantiles y proyectos a medida para centros de terapia ocupacional que confían en la calidez de la madera trabajada a mano.
              </p>
            </div>

            <div className="space-y-5">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2ECE1] border border-[#E5DDD0]">
                <img
                  src="/src/assets/images/taller_familiar_carpinteria_1796092804994.jpg"
                  alt="Manos artesanas lijando madera natural en el taller familiar Papá Gepetto"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <a
                  href={WORKSHOP_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C96B4B] hover:text-[#9E4F34] underline-offset-4 hover:underline"
                >
                  <span>Ver procesos en {WORKSHOP_INSTAGRAM_HANDLE}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenSpecialOrder}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#2C241E] hover:bg-[#4A6B5D] rounded-lg transition-colors cursor-pointer"
                >
                  Conversar sobre un proyecto
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
