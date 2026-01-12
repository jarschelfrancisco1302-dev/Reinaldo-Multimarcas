import React, { useState, useEffect } from 'react';
import { Car } from '../types';
import { addCar, deleteCar, getCars } from '../services/storageService';
import { Trash2, Plus, LogOut, Image, CarFront, Banknote, Calendar, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom'; // Using HashRouter from App

export const AdminPanel: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cars, setCars] = useState<Car[]>([]);

  // Form State
  const [newName, setNewName] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newYear, setNewYear] = useState('');
  const [newMileage, setNewMileage] = useState('');
  const [newDesc, setNewDesc] = useState('');

  useEffect(() => {
    // Check if previously logged in (session storage for simplicity)
    const sessionAuth = sessionStorage.getItem('admin_auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
      loadCars();
    }
  }, []);

  const loadCars = async () => {
    const data = await getCars();
    setCars(data);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded password as requested
    if (password === 'admin123') {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError('');
      loadCars();
    } else {
      setError('Senha incorreta.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
    setPassword('');
  };



  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newImage || !newPrice) return;

    const newCar: Car = {
      id: Date.now().toString(),
      name: newName,
      imageUrl: newImage,
      price: newPrice,
      year: newYear || new Date().getFullYear().toString(),
      mileage: newMileage,
      description: newDesc
    };

    const updated = await addCar(newCar);
    if (updated) {
      loadCars();
    }

    // Reset form
    setNewName('');
    setNewImage('');
    setNewPrice('');
    setNewYear('');
    setNewMileage('');
    setNewDesc('');
  };

  const handleDeleteCar = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este carro?')) {
      const success = await deleteCar(id);
      if (success) {
        setCars(prev => prev.filter(c => c.id !== id));
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-premium-900">Acesso Restrito</h2>
            <p className="text-gray-500 text-sm mt-2">Área exclusiva para o vendedor</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Senha de Acesso</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-premium-900 focus:border-premium-900 transition-colors"
                placeholder="Digite a senha..."
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              type="submit"
              className="w-full bg-premium-900 text-white py-3 rounded-lg font-semibold hover:bg-black transition-colors"
            >
              Entrar
            </button>
            <div className="text-center mt-4">
              <Link to="/" className="text-sm text-gray-500 hover:text-premium-900 flex items-center justify-center gap-1">
                <ArrowLeft className="w-4 h-4" /> Voltar ao site
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Admin Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-premium-900">Painel Administrativo</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-gray-600 hover:text-premium-900 font-medium">
              Ver Site
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Add Car Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-accent-600" />
                Adicionar Veículo
              </h2>
              <form onSubmit={handleAddCar} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Nome do Modelo *</label>
                  <div className="relative">
                    <CarFront className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Ex: Honda Civic Touring"
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Preço (R$) *</label>
                  <div className="relative">
                    <Banknote className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Ex: R$ 145.000"
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Ano</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={newYear}
                        onChange={(e) => setNewYear(e.target.value)}
                        placeholder="2023"
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Km</label>
                    <input
                      type="text"
                      value={newMileage}
                      onChange={(e) => setNewMileage(e.target.value)}
                      placeholder="30.000 km"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">URL da Imagem *</label>
                  <div className="relative">
                    <Image className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="url"
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      placeholder="https://..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  {newImage && (
                    <div className="mt-2 h-20 w-full rounded-md overflow-hidden border border-gray-200">
                      <img src={newImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Descrição Curta</label>
                  <textarea
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Detalhes opcionais..."
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-sm h-20 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent-600 hover:bg-accent-700 text-white font-semibold py-2.5 rounded-lg shadow transition-all duration-200"
                >
                  Adicionar Carro
                </button>
              </form>
            </div>
          </div>

          {/* Car List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Veículos Cadastrados ({cars.length})</h2>

            {cars.length === 0 ? (
              <div className="bg-white p-8 rounded-xl border border-dashed border-gray-300 text-center text-gray-500">
                Nenhum carro cadastrado. Adicione o primeiro ao lado.
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Veículo</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Preço</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cars.map((car) => (
                      <tr key={car.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              <img className="h-10 w-10 rounded-md object-cover" src={car.imageUrl} alt="" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{car.name}</div>
                              <div className="text-xs text-gray-500">{car.year} • {car.mileage || 'N/A'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-900 font-medium">{car.price}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleDeleteCar(car.id)}
                            className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors"
                            title="Excluir"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};