import { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, Search, X } from 'lucide-react';
import {
  buildProductQuoteMessage,
  buildWhatsAppUrl,
  CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/products';
import { WoodcraftPlate } from './WoodcraftPlate';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
  onOpenSpecialOrder: () => void;
}

export function CatalogSection({
  onSelectProduct,
  onOpenSpecialOrder,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.material.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="catalogo"
      className="py-16 sm:py-24 bg-[#F2ECE1] border-y border-[#E5DDD0]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Archivanta-style Section Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#8C6846] mb-2">
              Vitrina del taller · Valores referenciales en CLP
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-tight leading-[1.02] text-[#2C241E] text-balance">
              Catálogo de mobiliario y juegos de madera
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#5A4D42] leading-relaxed">
              Cada pieza se fabrica por encargo. Haz clic en cualquier modelo para ver detalles, personalizar terminación y cotizar directo por WhatsApp.
            </p>
          </div>
        </div>

        {/* Interactive Category Tabs + Quick Search */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#DDD3C3]">
          <div
            role="tablist"
            aria-label="Filtrar catálogo por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D] ${
                    active
                      ? 'bg-[#2C241E] text-[#FAF7F2]'
                      : 'bg-[#FAF7F2] text-[#5A4D42] hover:bg-white hover:text-[#2C241E] border border-[#DDD3C3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden xl:inline text-xs text-[#6B5D50] tabular-nums whitespace-nowrap">
              {filteredProducts.length} de {PRODUCTS.length} modelos
            </span>
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#7A6A5C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar cama, torre, pikler..."
                aria-label="Buscar en el catálogo"
                className="w-full pl-10 pr-9 py-2 text-sm bg-[#FAF7F2] border border-[#D7CCBB] rounded-lg text-[#2C241E] placeholder:text-[#8C7D6F] focus:outline-none focus:bg-white focus:border-[#4A6B5D] min-h-[42px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A6A5C] hover:text-[#2C241E] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="my-12 py-14 px-6 text-center rounded-2xl bg-[#FAF7F2] border border-[#DDD3C3]">
            <p className="font-display text-2xl font-semibold uppercase text-[#2C241E]">
              No encontramos modelos para “{searchQuery}”
            </p>
            <p className="mt-2 text-sm text-[#5A4D42] max-w-md mx-auto">
              Como fabricamos a pedido, también podemos diseñar esa pieza especial para tu hogar, jardín o centro terapéutico.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todos');
                }}
                className="px-4 py-2 text-sm font-medium text-[#2C241E] bg-[#F2ECE1] border border-[#D7CCBB] rounded-lg hover:bg-[#E5DDD0] transition-colors cursor-pointer"
              >
                Ver todo el catálogo
              </button>
              <button
                type="button"
                onClick={onOpenSpecialOrder}
                className="px-4 py-2 text-sm font-medium text-[#FAF7F2] bg-[#4A6B5D] rounded-lg hover:bg-[#3C584C] transition-colors cursor-pointer"
              >
                Cotizar pedido especial
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const directWhatsAppUrl = buildWhatsAppUrl(
                buildProductQuoteMessage({ productName: product.name })
              );

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#FAF7F2] rounded-2xl border border-[#DFD5C5] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(44,36,30,0.16)]"
                >
                  {/* 4:3 Image Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative w-full aspect-[4/3] bg-[#EFE8DC] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4A6B5D]"
                    aria-label={`Ver detalles de ${product.name}`}
                  >
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <WoodcraftPlate
                        kind={product.plateKind || 'silla-mesa'}
                        title={product.name}
                      />
                    )}
                  </button>

                  {/* Product Card Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <p className="text-xs font-medium text-[#8C6846]">
                      {product.category} · {product.ageRange}
                    </p>

                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-[#2C241E] leading-tight">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#C96B4B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        aria-label={`Abrir ficha de ${product.name}`}
                        className="w-8 h-8 rounded-full border border-[#D7CCBB] flex items-center justify-center text-[#5A4D42] hover:bg-[#2C241E] hover:text-[#FAF7F2] hover:border-[#2C241E] transition-colors shrink-0 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <dl className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#5A4D42]">
                      <div>
                        <dt className="inline font-semibold text-[#2C241E]">Medidas ref.: </dt>
                        <dd className="inline tabular-nums">{product.dimensions}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#2C241E]">Material: </dt>
                        <dd className="inline">{product.material}</dd>
                      </div>
                    </dl>

                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#E5DDD0]">
                        <span className="text-base sm:text-lg font-semibold text-[#2C241E] tabular-nums">
                          {product.priceLabel}
                        </span>
                        <span className="text-xs text-[#6B5D50] tabular-nums">
                          {product.leadTime}
                        </span>
                      </div>

                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#4A6B5D] hover:bg-[#3C584C] rounded-lg transition-colors min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Cotizar este modelo por WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
