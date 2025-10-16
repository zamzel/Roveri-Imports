import { Package, Shield, Clock, MapPin } from 'lucide-react';

interface AboutProps {
  address: string;
}

export function About({ address }: AboutProps) {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">
          Sobre a Roveri Imports
        </h2>

        <p className="text-xl text-gray-400 mb-16 max-w-3xl mx-auto text-center">
          Referência em importação de produtos premium, oferecendo tecnologia de ponta e perfumes exclusivos com qualidade garantida.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 bg-opacity-50 p-8 rounded-xl backdrop-blur-sm border border-gray-700 hover:border-white transition-all">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Package className="text-black" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Produtos Originais</h3>
            <p className="text-gray-400">
              Todos os nossos produtos são 100% originais e importados diretamente de fornecedores autorizados.
            </p>
          </div>

          <div className="bg-gray-800 bg-opacity-50 p-8 rounded-xl backdrop-blur-sm border border-gray-700 hover:border-white transition-all">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Shield className="text-black" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Garantia Total</h3>
            <p className="text-gray-400">
              Oferecemos garantia em todos os produtos para sua total segurança e tranquilidade.
            </p>
          </div>

          <div className="bg-gray-800 bg-opacity-50 p-8 rounded-xl backdrop-blur-sm border border-gray-700 hover:border-white transition-all">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Clock className="text-black" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Entrega Rápida</h3>
            <p className="text-gray-400">
              Envio rápido e seguro para todo o Brasil, com acompanhamento em tempo real.
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto bg-gray-800 bg-opacity-50 p-8 rounded-xl backdrop-blur-sm border border-gray-700">
          <div className="flex items-start space-x-4">
            <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="text-black" size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Nosso Endereço</h3>
              <p className="text-gray-300 text-lg">{address}</p>
              <p className="text-gray-400 mt-2">
                Visite nossa loja ou entre em contato para mais informações
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
