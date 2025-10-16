import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/7ec9b1d2-f4ee-4c86-8014-8a6c6b2429cf.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={logo}
              alt="Roveri Imports"
              className="w-12 h-12 rounded-full object-cover"
            />
            <span className="text-white font-bold text-xl">Roveri Imports</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('iphones')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              iPhones
            </button>
            <button
              onClick={() => scrollToSection('xiaomi')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Xiaomi
            </button>
            <button
              onClick={() => scrollToSection('perfumes')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Perfumes
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Contato
            </button>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('iphones')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              iPhones
            </button>
            <button
              onClick={() => scrollToSection('xiaomi')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              Xiaomi
            </button>
            <button
              onClick={() => scrollToSection('perfumes')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              Perfumes
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              Contato
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
