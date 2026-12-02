import { Paintbrush, ShieldCheck, Truck } from 'lucide-react';

const SAFETY_PILLARS = [
  {
    number: '01',
    icon: ShieldCheck,
    title: 'Maderas seleccionadas y cantos redondeados',
    description:
      'Elegimos pino insigne cepillado y terciado mueblería libre de nudos sueltos. Cada borde, barrote y esquina se fresa y lija a mano para evitar astillas y proteger las manos pequeñas.',
  },
  {
    number: '02',
    icon: Paintbrush,
    title: 'Barnices y pinturas no tóxicas seguras para niños',
    description:
      'Trabajamos únicamente con selladores al agua, pinturas acrílicas atóxicas y ceras naturales con aceite vegetal. Sin solventes fuertes ni olores invasivos dentro de la pieza.',
  },
  {
    number: '03',
    icon: Truck,
    title: 'Fabricación a pedido y despachos a regiones en Chile',
    description:
      'No producimos en serie: cada mueble nace para una familia, jardín o centro en particular. Entregamos armado o en kit de fácil armado, bien embalado a todo Chile.',
  },
];

const PROCESS_STEPS = [
  {
    step: 'Paso 01',
    title: 'Elige o personaliza',
    detail: 'Revisa los modelos del catálogo o cuéntanos las medidas de tu dormitorio o sala.',
  },
  {
    step: 'Paso 02',
    title: 'Cotiza por WhatsApp',
    detail: 'Confirmamos terminación, valor exacto, fecha de entrega y costo de envío.',
  },
  {
    step: 'Paso 03',
    title: 'Fabricación en taller',
    detail: 'Cortamos, ensamblamos y lijamos a mano cada pieza con terminación segura.',
  },
  {
    step: 'Paso 04',
    title: 'Entrega o despacho',
    detail: 'Coordinamos retiro, despacho en Santiago o envío embalado a regiones.',
  },
];

export function WorkshopSafetySection() {
  return (
    <section id="seguridad" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Archivanta-style Sticky Split: Left intro sticky, Right stacked cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs sm:text-sm font-medium text-[#4A6B5D] mb-2">
              Nuestro Taller y Seguridad Infantil
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-tight leading-[1.02] text-[#2C241E] text-balance">
              Construimos con la tranquilidad de un padre y el rigor del oficio
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A4D42] leading-relaxed max-w-md">
              Cuando fabricamos para niños y niñas, la terminación importa tanto como el diseño. Así cuidamos cada pieza antes de que llegue a tu casa o centro educativo.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="bg-[#F2ECE1] rounded-2xl border border-[#E5DDD0] p-6 sm:p-8 flex flex-col sm:flex-row gap-5 sm:gap-7 items-start"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF7F2] border border-[#DDD3C3] flex items-center justify-center text-[#4A6B5D]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-2xl font-semibold text-[#8C6846] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-[#2C241E] leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#5A4D42] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Archivanta-style How We Work 4-step strip */}
        <div className="mt-16 pt-14 border-t border-[#E5DDD0]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#8C6846] mb-1.5">
                Proceso simple y cercano
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-[#2C241E]">
                Cómo encargas tu pieza en 4 pasos
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white border border-[#E5DDD0]"
              >
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-[#C96B4B] tabular-nums">
                  {item.step}
                </p>
                <p className="mt-2 font-display text-xl font-semibold uppercase text-[#2C241E]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm text-[#5A4D42] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
