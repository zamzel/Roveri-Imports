import { MessageCircle } from 'lucide-react';

interface ProductCardProps {
  name: string;
  details: string;
  price: string;
  image: string;
  whatsappNumber: string;
}

export function ProductCard({ name, details, price, image, whatsappNumber }: ProductCardProps) {
  const handleWhatsApp = () => {
    const message = `Olá, tenho interesse no ${name}.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all transform hover:scale-105 group h-full flex flex-col">
      <div className="aspect-square bg-gray-800 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-gray-500">
          <span className="text-xs text-center px-2">{image}</span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-white mb-1">{name}</h3>
        <p className="text-gray-400 text-sm mb-3">{details}</p>
        <div className="mt-auto">
          <span className="text-xl font-bold text-white block mb-3">{price}</span>
          <button
            onClick={handleWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 w-full text-sm"
          >
            <MessageCircle size={16} />
            <span>Tenho interesse</span>
          </button>
        </div>
      </div>
    </div>
  );
}
