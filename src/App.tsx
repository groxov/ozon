import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import RequestsPage from './components/RequestsPage';
import NewRequestPage from './components/NewRequestPage';
import ClientsPage from './components/ClientsPage';
import EmployeesPage from './components/EmployeesPage';
import ReportsPage from './components/ReportsPage';
import SettingsPage from './components/SettingsPage';
import CalendarPage from './components/CalendarPage';
import InventoryPage from './components/InventoryPage';
import FinancePage from './components/FinancePage';
import RequestDetailsModal from './components/RequestDetailsModal';
import LandingPage from './components/LandingPage';
import PublicRequestForm from './components/PublicRequestForm';
import AboutCompanyPage from './components/AboutCompanyPage';
import LoginRegisterPage from './components/LoginRegisterPage';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { RepairRequest, PageType, UserType } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [selectedRequest, setSelectedRequest] = useState<RepairRequest | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<UserType>('user');
  const [userName, setUserName] = useState('');

  const handleViewRequest = (request: RepairRequest) => {
    setSelectedRequest(request);
  };

  const handleCloseDetails = () => {
    setSelectedRequest(null);
  };

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setSelectedRequest(null);
  };

  const handleLoginClick = () => {
    setCurrentPage('login');
  };

  const handleLogin = (type: UserType, name: string) => {
    setUserType(type);
    setUserName(name);
    setIsLoggedIn(true);
    // Админ идет в панель, обычный пользователь остается на главной
    if (type === 'admin') {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('landing');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    setIsLoggedIn(false);
    setCurrentPage('landing');
    setUserType('user');
    setUserName('');
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  // Show login/register page
  if (currentPage === 'login') {
    return <LoginRegisterPage onLogin={handleLogin} />;
  }

  if (currentPage === 'public-request' || currentPage === 'about-company') {
    // Public pages
    if (currentPage === 'public-request') {
      return <PublicRequestForm onNavigate={navigateTo} />;
    }
    if (currentPage === 'about-company') {
      return <AboutCompanyPage onNavigate={navigateTo} />;
    }
  }

  // Landing page for non-admin users
  if (!isLoggedIn || (isLoggedIn && userType === 'user' && currentPage === 'landing')) {
    return <LandingPage onLogin={handleLoginClick} onNavigate={navigateTo} isLoggedIn={isLoggedIn} userName={userName} onLogout={handleLogout} />;
  }

  // Admin panel - only for admin users
  if (userType !== 'admin') {
    return <LandingPage onLogin={handleLoginClick} onNavigate={navigateTo} isLoggedIn={isLoggedIn} userName={userName} onLogout={handleLogout} />;
  }

  return (
    <div className="bg-gradient-to-b from-white to-[#f9fafb]" style={{ minHeight: '100vh' }}>
      <Header
        userName={userName}
        userType={userType}
        onLogout={handleLogout}
        onNavigate={navigateTo}
        onMobileMenuToggle={handleMobileMenuToggle}
      />

      <div className="flex relative">
        {/* Mobile overlay */}
        {mobileMenuOpen && !isDesktop && (
          <div
            className="fixed inset-0 bg-black/50 z-30"
            onClick={handleMobileMenuToggle}
          />
        )}
        <Sidebar
          currentPage={currentPage}
          onNavigate={navigateTo}
          isOpen={mobileMenuOpen}
        />

        {/* Main Content */}
        <main className="flex-1 w-full" style={{ 
          marginLeft: isDesktop ? '15vw' : '0',
          paddingLeft: '2vw', 
          paddingRight: '2vw',
          paddingTop: '2vh',
          paddingBottom: '2vh'
        }}>
          <div className="w-full mx-auto" style={{ maxWidth: isDesktop ? 'calc(100vw - 15vw)' : '100vw' }}>
            {selectedRequest ? (
              <RequestDetailsModal request={selectedRequest} onClose={handleCloseDetails} />
            ) : (
              <>
                {currentPage === 'dashboard' && <Dashboard onViewRequest={handleViewRequest} />}
                {currentPage === 'requests' && <RequestsPage onViewRequest={handleViewRequest} />}
                {currentPage === 'new-request' && <NewRequestPage />}
                {currentPage === 'clients' && <ClientsPage />}
                {currentPage === 'employees' && <EmployeesPage />}
                {currentPage === 'reports' && <ReportsPage />}
                {currentPage === 'settings' && <SettingsPage />}
                {currentPage === 'inventory' && <InventoryPage />}
                {currentPage === 'calendar' && <CalendarPage />}
                {currentPage === 'finance' && <FinancePage />}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}