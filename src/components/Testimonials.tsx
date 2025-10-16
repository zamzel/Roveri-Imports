import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    text: 'Comprei meu iPhone 15 Pro e estou muito satisfeita! Produto original, preço justo e entrega rápida.',
    rating: 5,
  },
  {
    id: 2,
    name: 'João Santos',
    text: 'Excelente atendimento! O Xiaomi que comprei superou minhas expectativas. Recomendo muito!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ana Paula',
    text: 'Os perfumes importados são maravilhosos! Originais e com preços imbatíveis. Voltarei a comprar com certeza.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          O que nossos clientes dizem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>

              <p className="text-white font-semibold">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
