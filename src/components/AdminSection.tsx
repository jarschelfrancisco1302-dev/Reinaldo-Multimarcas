import React, { useState } from 'react';
import { Car } from '../types';
import { uploadCarImage } from '../services/storageService';
import { Plus, CarFront, Banknote, Calendar, Lock, LogOut, CheckCircle, Upload, Loader2 } from 'lucide-react';

interface AdminSectionProps {
  isAuthenticated: boolean;
  onLogin: (status: boolean) => void;
  onAddCar: (car: Car) => Promise<void>;
}

export const AdminSection: React.FC<AdminSectionProps> = ({ isAuthenticated, onLogin, onAddCar }) => {
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Estados do Formulário
  const [newName, setNewName] = useState('');
  const [newImage, setNewImage] = useState(''); // Keep for preview or fallback
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [newPrice, setNewPrice] = useState('');
  const [newYear, setNewYear] = useState('');
  const [newMileage, setNewMileage] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Senha fixa simples
      onLogin(true);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('Senha incorreta');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setNewImage(previewUrl);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || (!newImage && !imageFile)) return;

    setIsSubmitting(true);

    try {
      let finalImageUrl = newImage;

      if (imageFile) {
        const uploadedUrl = await uploadCarImage(imageFile);
        if (uploadedUrl) {
          finalImageUrl = uploadedUrl;
        } else {
          alert('Erro ao fazer upload da imagem.');
          setIsSubmitting(false);
          return;
        }
      }

      const newCar: Car = {
        id: Date.now().toString(), // Will be ignored by DB auto-gen usually, but kept for type compliance before reload
        name: newName,
        imageUrl: finalImageUrl,
        price: newPrice,
        year: newYear || new Date().getFullYear().toString(),
        mileage: newMileage,
        description: newDesc
      };

      await onAddCar(newCar);

      // Limpar formulário
      setNewName('');
      setNewImage('');
      setImageFile(null);
      setNewPrice('');
      setNewYear('');
      setNewMileage('');
      setNewDesc('');

      alert('Veículo adicionado à vitrine com sucesso!');
    } catch (error) {
      console.error("Error adding car", error);
      alert('Erro ao adicionar carro.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Se não estiver logado, mostra tela de login
  if (!isAuthenticated) {
    return (
      <div className="bg-slate-100 border-y border-gray-200 py-12 transition-all duration-500 ease-in-out">
        <div className="container mx-auto px-4 max-w-md">
          <div className="bg-white p-8 rounded-2xl shadow-xl text-center border border-gray-100">
            <div className="bg-premium-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-premium-900/20">
              <Lock className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Acesso do Vendedor</h3>
            <p className="text-gray-500 mb-8">Digite sua senha para gerenciar o estoque.</p>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-premium-900 focus:border-premium-900 outline-none transition-all"
                autoFocus
              />
              {loginError && <p className="text-red-500 text-sm font-medium">{loginError}</p>}
              <button
                type="submit"
                className="w-full bg-premium-900 text-white py-3.5 rounded-xl font-bold hover:bg-black transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
              >
                Acessar Painel
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Se logado, mostra formulário de adicionar
  return (
    <div className="bg-white border-b border-gray-200 shadow-inner py-12 relative animate-fade-in-down">
      {/* Header do Admin */}
      <div className="container mx-auto px-4 flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Modo de Edição Ativo</h2>
        </div>
        <button
          onClick={() => onLogin(false)}
          className="text-sm text-red-600 hover:text-red-800 flex items-center gap-2 font-semibold bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sair
        </button>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent-100 rounded-lg">
              <Plus className="w-6 h-6 text-accent-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Cadastrar Novo Veículo</h3>
              <p className="text-gray-500 text-sm">O carro aparecerá imediatamente na vitrine abaixo.</p>
            </div>
          </div>

          <form onSubmit={handleAddSubmit} className="bg-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Coluna 1 */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Nome do Modelo *</label>
                  <div className="relative">
                    <CarFront className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Ex: BMW 320i M Sport"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none transition-shadow bg-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Preço (R$) *</label>
                  <div className="relative">
                    <Banknote className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Ex: R$ 289.900"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none transition-shadow bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Ano</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={newYear}
                        onChange={(e) => setNewYear(e.target.value)}
                        placeholder="2023"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Quilometragem</label>
                    <input
                      type="text"
                      value={newMileage}
                      onChange={(e) => setNewMileage(e.target.value)}
                      placeholder="Ex: 12.000 km"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Coluna 2 */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Foto do Veículo *</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-gray-50 transition-colors text-center cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="bg-blue-50 p-3 rounded-full mb-3">
                      <Upload className="w-6 h-6 text-blue-500" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">Clique para enviar imagem</span>
                    <span className="text-xs text-gray-400 mt-1">PNG, JPG até 5MB</span>
                  </div>

                  {newImage && (
                    <div className="mt-4 relative rounded-lg overflow-hidden h-32 w-full border border-gray-200">
                      <img src={newImage} className="w-full h-full object-cover" alt="Preview" />
                      <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">Preview</div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Descrição do Veículo</label>
                  <textarea
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Descreva os detalhes, opcionais e estado de conservação..."
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none h-[100px] resize-none bg-white"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto bg-accent-600 hover:bg-accent-700 disabled:bg-gray-400 text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-accent-500/30 transition-all duration-200 transform hover:scale-105 flex items-center gap-2 justify-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Adicionando...
                  </>
                ) : (
                  '+ Adicionar à Vitrine'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};