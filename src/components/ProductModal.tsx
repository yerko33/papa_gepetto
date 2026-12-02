import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Ruler, ShieldCheck, Clock, X } from 'lucide-react';
import {
  buildProductQuoteMessage,
  buildWhatsAppUrl,
  FINISH_OPTIONS,
  type Product,
} from '../data/products';
import { WoodcraftPlate } from './WoodcraftPlate';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedFinish, setSelectedFinish] = useState<string>(FINISH_OPTIONS[0].label);
  const [customSize, setCustomSize] = useState('');
  const [engraving, setEngraving] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedFinish(FINISH_OPTIONS[0].label);
    setCustomSize('');
    setEngraving('');
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const message = buildProductQuoteMessage({
    productName: product.name,
    finish: selectedFinish,
    customSize,
    engraving,
  });
  const whatsAppUrl = buildWhatsAppUrl(message);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2C241E]/55 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#FAF7F2] rounded-2xl border border-[#DCD2C2] shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del producto"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2C241E] border border-[#DCD2C2] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left column: Image + technical specs */}
          <div className="md:col-span-5 bg-[#F2ECE1] p-5 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E5DDD0]">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white border border-[#E5DDD0]">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <WoodcraftPlate
                  kind={product.plateKind || 'silla-mesa'}
                  title={product.name}
                />
              )}
            </div>

            <div className="mt-5 space-y-3 text-xs sm:text-sm text-[#4A3F35]">
              <div className="flex items-start gap-2.5">
                <Ruler className="w-4 h-4 text-[#8C6846] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-[#2C241E] block">Medidas referenciales</span>
                  <span className="tabular-nums">{product.dimensions}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#4A6B5D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-[#2C241E] block">Material y seguridad</span>
                  <span>{product.material}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C96B4B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-[#2C241E] block">Tiempo estimado de fabricación</span>
                  <span className="tabular-nums">{product.leadTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Customization + WhatsApp Quote Builder */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
            <p className="text-xs font-medium text-[#8C6846] tracking-wide">
              {product.category} · Edad sugerida: {product.ageRange}
            </p>
            <h3
              id="modal-product-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#2C241E] pr-8"
            >
              {product.name}
            </h3>
            <p className="mt-2 text-lg font-semibold text-[#4A6B5D] tabular-nums">
              {product.priceLabel}
            </p>

            <p className="mt-3 text-sm text-[#5A4D42] leading-relaxed">
              {product.description}
            </p>

            <ul className="mt-3 space-y-1 text-xs sm:text-sm text-[#4A3F35]">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="text-[#C96B4B] font-bold" aria-hidden="true">·</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Customization fields */}
            <div className="mt-6 pt-5 border-t border-[#E5DDD0] space-y-4">
              <div>
                <span className="block text-xs font-semibold text-[#2C241E] mb-2">
                  1. Elige la terminación o color referencial
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {FINISH_OPTIONS.map((option) => {
                    const active = selectedFinish === option.label;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedFinish(option.label)}
                        className={`flex items-center gap-2 px-3 py-2 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-white border-[#2C241E] text-[#2C241E] font-medium'
                            : 'bg-[#F2ECE1]/70 border-[#DCD2C2] text-[#5A4D42] hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#2C241E]/20 shrink-0"
                          style={{ backgroundColor: option.swatch }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.allowCustomSize && (
                  <div>
                    <label
                      htmlFor="custom-size-input"
                      className="block text-xs font-semibold text-[#2C241E] mb-1.5"
                    >
                      2. Medida especial (opcional)
                    </label>
                    <input
                      id="custom-size-input"
                      type="text"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      placeholder="Ej. Para colchón 1 plaza"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#DCD2C2] rounded-lg text-[#2C241E] placeholder:text-[#8C7D6F] focus:outline-none focus:border-[#4A6B5D]"
                    />
                  </div>
                )}

                {product.allowEngraving && (
                  <div className={product.allowCustomSize ? '' : 'sm:col-span-2'}>
                    <label
                      htmlFor="engraving-input"
                      className="block text-xs font-semibold text-[#2C241E] mb-1.5"
                    >
                      {product.allowCustomSize ? '3. Grabado / nombre (opcional)' : '2. Grabado o nota personalizada (opcional)'}
                    </label>
                    <input
                      id="engraving-input"
                      type="text"
                      value={engraving}
                      onChange={(e) => setEngraving(e.target.value)}
                      placeholder="Ej. Nombre “Mateo” o fecha"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#DCD2C2] rounded-lg text-[#2C241E] placeholder:text-[#8C7D6F] focus:outline-none focus:border-[#4A6B5D]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Live WhatsApp Message Preview & CTA */}
            <div className="mt-5 p-3.5 rounded-xl bg-[#F2ECE1] border border-[#E5DDD0]">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-semibold text-[#5A4D42]">
                  Vista previa del mensaje para WhatsApp
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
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
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#4A3F35] whitespace-pre-line leading-relaxed">
                {message.replace(/\*/g, '')}
              </p>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF7F2] bg-[#4A6B5D] hover:bg-[#3C584C] rounded-lg transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cotizar este modelo por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-sm font-medium text-[#5A4D42] bg-white hover:bg-[#F2ECE1] border border-[#DCD2C2] rounded-lg transition-colors min-h-[44px] cursor-pointer"
              >
                Seguir viendo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
