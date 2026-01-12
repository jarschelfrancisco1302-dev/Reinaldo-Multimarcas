import React from 'react';
import { Shield, Lock, Unlock } from 'lucide-react';

interface FooterProps {
  onAdminClick: () => void;
  isAdminOpen: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onAdminClick, isAdminOpen }) => {
  return (
    <footer className="bg-premium-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-white/10 p-3 rounded-full">
            <Shield className="w-6 h-6 text-white" />
          </div>
        </div>
        <p className="text-lg font-medium text-white mb-2">Vendas diretas com o proprietário</p>
        <p className="mb-6">Atendimento personalizado pelo WhatsApp</p>

        <div className="flex flex-col items-center gap-4 relative">
          <div className="text-sm opacity-60">
            &copy; {new Date().getFullYear()} Reinaldo Multimarcas. Todos os direitos reservados.
          </div>

          {/* Botão de Acesso Administrativo */}
          <button
            onClick={onAdminClick}
            className={`mt-6 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 border ${isAdminOpen
                ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20'
                : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10 hover:text-gray-300'
              }`}
          >
            {isAdminOpen ? (
              <>
                <Unlock className="w-3 h-3" /> Fechar Admin
              </>
            ) : (
              <>
                <Lock className="w-3 h-3" /> Área do Vendedor
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};