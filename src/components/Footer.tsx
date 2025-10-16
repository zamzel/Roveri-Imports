import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import logo from '../assets/7ec9b1d2-f4ee-4c86-8014-8a6c6b2429cf.png';

interface FooterProps {
  whatsappNumber: string;
  instagram?: string;
  address?: string;
}

export function Footer({ whatsappNumber, instagram, address }: FooterProps) {
  return (
    <footer id="contato" className="bg-black border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={logo}
                alt="Roveri Imports"
                className="w-12 h-12 rounded-full object-cover"
              />
              <span className="text-white font-bold text-xl">Roveri Imports</span>
            </div>
            <p className="text-gray-400">
              Tecnologia e sofisticação com os melhores preços do mercado.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contato</h3>
            <div className="space-y-3">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <MessageCircle size={20} />
                <span>WhatsApp</span>
              </a>

              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Instagram size={20} />
                  <span>Instagram</span>
                </a>
              )}

              {address && (
                <div className="flex items-start space-x-2 text-gray-400">
                  <MapPin size={20} className="mt-1 flex-shrink-0" />
                  <span>{address}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Produtos</h3>
            <div className="space-y-2">
              <button
                onClick={() => document.getElementById('iphones')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                iPhones
              </button>
              <button
                onClick={() => document.getElementById('xiaomi')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Xiaomi
              </button>
              <button
                onClick={() => document.getElementById('perfumes')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Perfumes
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500">
            © 2025 Roveri Imports — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
