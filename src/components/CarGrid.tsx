import React from 'react';
import { Car } from '../types';
import { MessageCircle, Gauge, Tag, Trash2 } from 'lucide-react';

interface CarGridProps {
  cars: Car[];
  isAdmin?: boolean;
  onDelete?: (id: string) => void;
}

export const CarGrid: React.FC<CarGridProps> = ({ cars, isAdmin = false, onDelete }) => {
  const phoneNumber = "5516988219277";

  const getWhatsAppLink = (carName: string) => {
    const message = `Olá! Tenho interesse no carro ${carName}. Gostaria de mais informações.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  if (cars.length === 0) {
    return (
      <div className="py-20 text-center bg-gray-50 border-t border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-600">Nenhum veículo disponível no momento.</h2>
        <p className="text-gray-500 mt-2">Utilize o painel administrativo para adicionar novos carros.</p>
      </div>
    );
  }

  return (
    <section id="estoque" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-premium-900 mb-4">Veículos Disponíveis</h2>
          <div className="h-1 w-24 bg-accent-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Confira nossa seleção exclusiva. Clique em "Tenho interesse" para negociar diretamente pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div 
              key={car.id} 
              className={`group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col relative ${isAdmin ? 'ring-2 ring-red-400 ring-offset-2' : ''}`}
            >
              
              {/* Botão de Excluir (Só aparece se for admin) */}
              {isAdmin && onDelete && (
                <div className="absolute top-3 left-3 z-30 animate-pulse">
                     <button 
                        onClick={() => onDelete(car.id)}
                        className="bg-red-600 text-white p-2.5 rounded-full shadow-lg hover:bg-red-700 transition-colors transform hover:scale-110 flex items-center justify-center border-2 border-white"
                        title="Excluir este veículo"
                     >
                        <Trash2 className="w-5 h-5" />
                     </button>
                </div>
              )}

              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={car.imageUrl} 
                  alt={car.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-premium-900/90 backdrop-blur-md text-white px-3 py-1 rounded-lg text-sm font-semibold shadow-lg z-10">
                  {car.year}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-premium-900 mb-2">{car.name}</h3>
                <div className="text-2xl font-bold text-accent-600 mb-4">{car.price}</div>
                
                {/* Details Pills */}
                <div className="flex flex-wrap gap-2 mb-4 text-xs text-gray-600">
                    {car.mileage && (
                        <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                            <Gauge className="w-3 h-3" />
                            {car.mileage}
                        </div>
                    )}
                     <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <Tag className="w-3 h-3" />
                        Pronta entrega
                    </div>
                </div>

                {car.description && (
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-grow">
                    {car.description}
                  </p>
                )}

                <a 
                  href={getWhatsAppLink(car.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full flex items-center justify-center gap-2 bg-premium-900 hover:bg-black text-white py-3 px-4 rounded-xl font-medium transition-colors duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  Tenho interesse
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};