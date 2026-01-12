import React from 'react';
import { ChevronDown, ShieldCheck, Star, Zap } from 'lucide-react';

interface HeroProps {
  scrollToGrid: () => void;
}

export const Hero: React.FC<HeroProps> = ({ scrollToGrid }) => {
  return (
    <div className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-premium-900 text-white py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop"
          alt="Luxury Car Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-premium-900 via-premium-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl mt-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-in-up">
          <Star className="w-4 h-4 text-accent-500 fill-accent-500" />
          <span className="text-sm font-medium tracking-wide text-gray-200">Veículos Premium Selecionados</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight drop-shadow-lg">
          Seu próximo carro está aqui. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            Compre com confiança.
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Carros selecionados, procedência garantida e atendimento direto com o proprietário. A experiência que você merece.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToGrid}
            className="group relative px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-accent-500/20 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Ver carros disponíveis
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left max-w-3xl mx-auto">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h3 className="font-semibold text-white min-h-[3rem] flex items-center">Garantia de Procedência</h3>
              <p className="text-sm text-gray-400 mt-1">Todos os veículos passam por vistoria cautelar rigorosa.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <Zap className="w-8 h-8 text-accent-500 shrink-0" />
            <div>
              <h3 className="font-semibold text-white min-h-[3rem] flex items-center">Atendimento Ágil</h3>
              <p className="text-sm text-gray-400 mt-1">Negociação direta sem burocracia desnecessária.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <Star className="w-8 h-8 text-purple-400 shrink-0" />
            <div>
              <h3 className="font-semibold text-white min-h-[3rem] flex items-center">Qualidade Premium</h3>
              <p className="text-sm text-gray-400 mt-1">Apenas carros em excelente estado de conservação.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};