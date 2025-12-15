import React, { useState } from 'react';
import { WelcomePage } from './components/WelcomePage';
import { LocationSelector } from './components/LocationSelector';
import { MenuPage } from './components/MenuPage';
import { AdminButton } from './components/AdminButton';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import type { Location } from './data/menuData';

/**
 * APP PRINCIPAL - Katsu Lamen Digital Menu
 * 
 * FLUXO DE NAVEGAÇÃO MULTI-REGIONAL:
 * 1. WelcomePage → Tela de boas-vindas inicial
 * 2. LocationSelector → Escolha da unidade/região
 * 3. MenuPage → Cardápio filtrado pela localização
 * 
 * ADMIN:
 * - AdminButton (canto inferior direito) → AdminLoginModal → AdminDashboard
 * 
 * ESTADO:
 * - currentScreen: controla qual tela está visível
 * - selectedLocation: armazena a região selecionada
 * - adminState: controla estado do painel administrativo
 */

type Screen = 'welcome' | 'location-select' | 'menu';

// Mapeamento de location ID para nome amigável
const LOCATION_NAMES: Record<string, string> = {
  'aguas-claras': 'Águas Claras',
  'sudoeste': 'Sudoeste',
  'asa-norte': 'Asa Norte',
  'asa-sul': 'Asa Sul',
  'asa-sul-402': 'Asa Sul 402',
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  
  // Estado Admin
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [adminLocation, setAdminLocation] = useState<string>('');

  const handleEnterFromWelcome = () => {
    setCurrentScreen('location-select');
  };

  const handleSelectLocation = (location: Location) => {
    setSelectedLocation(location);
    setCurrentScreen('menu');
  };

  const handleBackToLocationSelect = () => {
    setCurrentScreen('location-select');
  };

  const handleAdminLoginSuccess = (location: string) => {
    setAdminLocation(location);
    setShowAdminLogin(false);
    setShowAdminDashboard(true);
  };

  const handleAdminLogout = () => {
    setShowAdminDashboard(false);
    setAdminLocation('');
  };

  return (
    <>
      {currentScreen === 'welcome' && (
        <WelcomePage onEnter={handleEnterFromWelcome} />
      )}

      {currentScreen === 'location-select' && (
        <LocationSelector
          onSelectLocation={handleSelectLocation}
          onBack={() => setCurrentScreen('welcome')}
        />
      )}

      {currentScreen === 'menu' && selectedLocation && (
        <MenuPage 
          location={selectedLocation}
          onChangeLocation={handleBackToLocationSelect}
          onBackToWelcome={() => {
            setCurrentScreen('welcome');
            setSelectedLocation(null);
          }}
        />
      )}

      {/* Botão Admin - SOMENTE visível na tela de boas-vindas */}
      {currentScreen === 'welcome' && !showAdminDashboard && (
        <AdminButton onClick={() => setShowAdminLogin(true)} />
      )}

      {/* Modal de Login Admin */}
      {showAdminLogin && (
        <AdminLoginModal
          onClose={() => setShowAdminLogin(false)}
          onLoginSuccess={handleAdminLoginSuccess}
        />
      )}

      {/* Dashboard Administrativo */}
      {showAdminDashboard && (
        <AdminDashboard
          location={adminLocation}
          locationName={LOCATION_NAMES[adminLocation] || adminLocation}
          onClose={() => setShowAdminDashboard(false)}
          onLogout={handleAdminLogout}
        />
      )}
    </>
  );
}