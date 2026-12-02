import { useState } from 'react';
import type { Product } from './data/products';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FamilyStorySection } from './components/FamilyStorySection';
import { CatalogSection } from './components/CatalogSection';
import { WorkshopSafetySection } from './components/WorkshopSafetySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { SpecialOrderModal } from './components/SpecialOrderModal';

export default function App() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [specialOrderOpen, setSpecialOrderOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C241E]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenSpecialOrder={() => setSpecialOrderOpen(true)} />
        <FamilyStorySection onOpenSpecialOrder={() => setSpecialOrderOpen(true)} />
        <CatalogSection
          onSelectProduct={(product) => setActiveProduct(product)}
          onOpenSpecialOrder={() => setSpecialOrderOpen(true)}
        />
        <WorkshopSafetySection />
        <FaqSection onOpenSpecialOrder={() => setSpecialOrderOpen(true)} />
      </main>

      <Footer />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />

      <SpecialOrderModal
        isOpen={specialOrderOpen}
        onClose={() => setSpecialOrderOpen(false)}
      />
    </div>
  );
}
