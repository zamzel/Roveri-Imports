import { MessageCircle, Instagram } from 'lucide-react';

interface SocialButtonsProps {
  whatsappNumber: string;
  instagramUrl: string;
}

export function SocialButtons({ whatsappNumber, instagramUrl }: SocialButtonsProps) {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">
          Entre em contato agora
        </h2>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto text-center">
          Fale conosco pelo WhatsApp ou acompanhe nossas novidades no Instagram
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 max-w-3xl mx-auto">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-12 py-6 rounded-xl font-bold text-xl transition-all transform hover:scale-105 shadow-2xl hover:shadow-green-500/50 flex items-center justify-center space-x-3"
          >
            <MessageCircle size={32} />
            <span>Falar no WhatsApp</span>
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-12 py-6 rounded-xl font-bold text-xl transition-all transform hover:scale-105 shadow-2xl hover:shadow-pink-500/50 flex items-center justify-center space-x-3"
          >
            <Instagram size={32} />
            <span>Seguir no Instagram</span>
          </a>
        </div>

        <p className="text-gray-500 text-center mt-12 text-lg">
          Atendimento rápido e personalizado para você
        </p>
      </div>
    </section>
  );
}
