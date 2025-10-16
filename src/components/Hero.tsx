import logo from '../assets/7ec9b1d2-f4ee-4c86-8014-8a6c6b2429cf.png';

interface HeroProps {
  onShowProducts: () => void;
}

export function Hero({ onShowProducts }: HeroProps) {
  const handleShowProducts = () => {
    onShowProducts();
    setTimeout(() => {
      const element = document.getElementById('products');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-black via-gray-900 to-black pt-20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex justify-center mb-8 animate-fade-in">
          <img
            src={logo}
            alt="Roveri Imports"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-2xl"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Tecnologia e sofisticação
          <br />
          <span className="bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent">
            em um só lugar
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
          iPhones, Xiaomi e Perfumes importados com os melhores preços
        </p>

        <button
          onClick={handleShowProducts}
          className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-200 transition-all transform hover:scale-105 inline-flex items-center space-x-2"
        >
          <span>Ver produtos</span>
        </button>
      </div>
    </section>
  );
}
