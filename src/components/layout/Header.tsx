import React, { useState, useEffect } from 'react';
import { UserType } from '../../types';

interface HeaderProps {
  userName: string;
  userType: UserType;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  onMobileMenuToggle: () => void;
}

export function Header({ userName, userType, onLogout, onNavigate, onMobileMenuToggle }: HeaderProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 640);
      setIsTablet(window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100" style={{ height: '6vh' }}>
      <div className="w-full mx-auto" style={{ paddingLeft: '2vw', paddingRight: '2vw' }}>
        <div className="flex justify-between items-center" style={{ height: '6vh' }}>
          <div className="flex items-center" style={{ gap: '1.5vw' }}>
            <button
              onClick={onMobileMenuToggle}
              className="hover:bg-gray-100 transition-colors"
              style={{ padding: '1vw', borderRadius: '0.5vw', display: isMobile ? 'block' : 'none' }}
              aria-label="Toggle menu"
            >
              <svg style={{ width: '2vw', height: '2vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div 
              className="flex items-center cursor-pointer" 
              style={{ gap: '1.5vw' }}
              onClick={() => onNavigate('dashboard')}
            >
              <div className="bg-gradient-to-br from-[#a020f0] to-[#1e5afc] flex items-center justify-center shadow-md" style={{ width: '3.5vw', height: '3.5vw', borderRadius: '0.9vw' }}>
                <span className="text-white font-bold" style={{ fontSize: '1.8vw' }}>О</span>
              </div>
              <div style={{ display: !isMobile ? 'block' : 'none' }}>
                <h1 className="font-bold text-gray-900" style={{ fontSize: '1.3vw', lineHeight: '1.2' }}>Озон Калининград</h1>
                <p className="text-gray-500" style={{ fontSize: '1vw', lineHeight: '1.2' }}>Ремонт техники</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center" style={{ gap: '1.5vw' }}>
            <div className="text-right" style={{ display: !isTablet ? 'block' : 'none' }}>
              <p className="font-semibold text-gray-800" style={{ fontSize: '1.1vw', lineHeight: '1.2' }}>{userName}</p>
              <p className="text-gray-500" style={{ fontSize: '0.9vw', lineHeight: '1.2' }}>{userType === 'admin' ? 'Администратор' : 'Пользователь'}</p>
            </div>
            <button 
              onClick={onLogout}
              className="hover:bg-gray-100 text-gray-600 transition-colors"
              style={{ padding: '1vw', borderRadius: '0.5vw' }}
              aria-label="Выйти"
            >
              <svg style={{ width: '1.5vw', height: '1.5vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

