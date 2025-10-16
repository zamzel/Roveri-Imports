import { ChevronRight, ChevronLeft } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { useRef, useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  details: string;
  price: string;
  image: string;
}

interface ProductSectionProps {
  id: string;
  title: string;
  products: Product[];
  whatsappNumber: string;
}

export function ProductSection({ id, title, products, whatsappNumber }: ProductSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    checkScrollPosition();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollPosition);
      window.addEventListener('resize', checkScrollPosition);
      return () => {
        container.removeEventListener('scroll', checkScrollPosition);
        window.removeEventListener('resize', checkScrollPosition);
      };
    }
  }, [products]);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 300;
    const targetScroll = direction === 'right'
      ? container.scrollLeft + scrollAmount
      : container.scrollLeft - scrollAmount;

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <div className="animate-fade-in">
      <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
        {title}
      </h3>

      <div className="relative group">
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <div className="flex gap-4 px-4 md:px-0" style={{ minWidth: 'min-content' }}>
            {products.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-72">
                <ProductCard
                  name={product.name}
                  details={product.details}
                  price={product.price}
                  image={product.image}
                  whatsappNumber={whatsappNumber}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Seta para a esquerda - visível apenas em desktop */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
            aria-label="Rolar para a esquerda"
          >
            <ChevronLeft size={32} className="text-white" />
          </button>
        )}

        {/* Seta para a direita - visível apenas em desktop */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20 animate-pulse"
            aria-label="Rolar para a direita"
          >
            <ChevronRight size={32} className="text-white" />
          </button>
        )}
      </div>
    </div>
  );
}
