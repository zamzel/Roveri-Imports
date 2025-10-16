import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { About } from './components/About';
import { SocialButtons } from './components/SocialButtons';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { iphones, xiaomiDevices, perfumes } from './data/products';

const WHATSAPP_NUMBER = '5511999999999';
const INSTAGRAM_URL = 'https://instagram.com/roveriimports';
const ADDRESS = 'São Paulo, SP';

type Category = 'iPhone' | 'Xiaomi' | 'Perfumes';

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const handleShowProducts = () => {
    setShowProducts(true);
    document.body.style.overflow = 'auto';
  };

  const getProducts = () => {
    switch (selectedCategory) {
      case 'iPhone':
        return iphones;
      case 'Xiaomi':
        return xiaomiDevices;
      case 'Perfumes':
        return perfumes;
      default:
        return [];
    }
  };

  const getTitle = () => {
    switch (selectedCategory) {
      case 'iPhone':
        return 'iPhones disponíveis';
      case 'Xiaomi':
        return 'Aparelhos Xiaomi';
      case 'Perfumes':
        return 'Perfumes Importados';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <Hero onShowProducts={handleShowProducts} />

      {showProducts && (
        <>
          <section id="products" className="py-20 bg-black animate-fade-in">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
                Escolha a categoria
              </h2>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                <button
                  onClick={() => setSelectedCategory('iPhone')}
                  className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 w-full sm:w-auto ${
                    selectedCategory === 'iPhone'
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-white hover:bg-gray-700'
                  }`}
                >
                  iPhone
                </button>
                <button
                  onClick={() => setSelectedCategory('Xiaomi')}
                  className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 w-full sm:w-auto ${
                    selectedCategory === 'Xiaomi'
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-white hover:bg-gray-700'
                  }`}
                >
                  Xiaomi
                </button>
                <button
                  onClick={() => setSelectedCategory('Perfumes')}
                  className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 w-full sm:w-auto ${
                    selectedCategory === 'Perfumes'
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-white hover:bg-gray-700'
                  }`}
                >
                  Perfumes
                </button>
              </div>

              {selectedCategory && (
                <ProductSection
                  id={selectedCategory.toLowerCase()}
                  title={getTitle()}
                  products={getProducts()}
                  whatsappNumber={WHATSAPP_NUMBER}
                />
              )}
            </div>
          </section>

          <About address={ADDRESS} />

          <SocialButtons
            whatsappNumber={WHATSAPP_NUMBER}
            instagramUrl={INSTAGRAM_URL}
          />
        </>
      )}

      <Footer
        whatsappNumber={WHATSAPP_NUMBER}
        instagram={INSTAGRAM_URL}
        address={ADDRESS}
      />

      <WhatsAppButton phoneNumber={WHATSAPP_NUMBER} />
    </div>
  );
}

export default App;
