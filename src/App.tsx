import React, { useEffect, useState, useRef } from 'react';
import { Hero } from './components/Hero';
import { CarGrid } from './components/CarGrid';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AdminSection } from './components/AdminSection';
import { Footer } from './components/Footer';
import { getCars, addCar, deleteCar } from './services/storageService';
import { Car } from './types';

const App: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const adminSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Carregar carros
    const loadCars = async () => {
      const data = await getCars();
      setCars(data);
    };
    loadCars();

    // Verificar sessão existente
    const sessionAuth = sessionStorage.getItem('admin_auth');
    if (sessionAuth === 'true') {
      setIsAdminAuthenticated(true);
      setShowAdmin(true); // Se já estiver logado, mostra o painel
    }
  }, []);

  const scrollToGrid = () => {
    const element = document.getElementById('estoque');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleAdmin = () => {
    setShowAdmin(prev => {
      const newState = !prev;
      // Scroll suave para o admin se estiver abrindo
      if (newState) {
        setTimeout(() => {
          adminSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
      return newState;
    });
  };

  const handleLogin = (status: boolean) => {
    setIsAdminAuthenticated(status);
    if (status) {
      sessionStorage.setItem('admin_auth', 'true');
    } else {
      sessionStorage.removeItem('admin_auth');
      setShowAdmin(false); // Fecha o painel ao sair
    }
  };

  const handleAddCar = async (newCar: Car) => {
    const updated = await addCar(newCar);
    if (updated) {
      // Reload list to ensure consistency or append locally
      const allCars = await getCars();
      setCars(allCars);
    }
  };

  const handleDeleteCar = async (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este veículo da vitrine?')) {
      const success = await deleteCar(id);
      if (success) {
        setCars(prev => prev.filter(c => c.id !== id));
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Hero scrollToGrid={scrollToGrid} />

        {/* Seção Admin In-Page */}
        <div ref={adminSectionRef}>
          {showAdmin && (
            <AdminSection
              isAuthenticated={isAdminAuthenticated}
              onLogin={handleLogin}
              onAddCar={handleAddCar}
            />
          )}
        </div>

        <CarGrid
          cars={cars}
          isAdmin={isAdminAuthenticated} // Passa permissão para o Grid
          onDelete={handleDeleteCar}
        />
      </main>

      <Footer onAdminClick={toggleAdmin} isAdminOpen={showAdmin} />
      <WhatsAppButton />
    </div>
  );
};

export default App;