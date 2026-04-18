interface LandingPageProps {
  onLogin: () => void;
  onNavigate: (page: string) => void;
  isLoggedIn?: boolean;
  userName?: string;
  onLogout?: () => void;
}

import { useState, useEffect } from 'react';

export default function LandingPage({ onLogin, onNavigate, isLoggedIn = false, userName = '', onLogout }: LandingPageProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return (
    <div className="bg-white" style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="mx-auto" style={{ 
          maxWidth: '95vw',
          paddingLeft: '2vw',
          paddingRight: '2vw'
        }}>
          <div className="flex justify-between items-center" style={{ height: '8vh' }}>
            {/* Logo */}
            <div className="flex items-center" style={{ gap: '1.5vw' }}>
              <div className="bg-gradient-to-br from-[#a020f0] to-[#1e5afc] shadow-lg flex items-center justify-center" style={{ 
                width: '3.5vw',
                height: '3.5vw',
                borderRadius: '0.9vw'
              }}>
                <span className="text-white font-bold" style={{ fontSize: '1.8vw' }}>О</span>
              </div>
              <div style={{ display: !isMobile ? 'block' : 'none' }}>
                <h1 className="font-bold text-gray-900" style={{ fontSize: '1.5vw', lineHeight: '1.2' }}>Озон Калининград</h1>
                <p className="text-gray-500" style={{ fontSize: '1.1vw', lineHeight: '1.2' }}>Ремонт техники</p>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="hover:bg-gray-100 transition-colors"
              style={{ 
                display: isMobile ? 'block' : 'none',
                padding: '1vw',
                borderRadius: '0.5vw'
              }}
            >
              <svg style={{ width: '2.5vw', height: '2.5vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Navigation */}
            <nav className="items-center" style={{ 
              display: isMobile ? 'none' : 'flex',
              gap: '1vw'
            }}>
              <a href="#main" className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '1vh',
                paddingBottom: '1vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}>
                Главная
              </a>
              <a href="#about" className="text-purple-600 hover:bg-purple-50 relative font-medium transition-colors" style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '1vh',
                paddingBottom: '1vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}>
                О компании
                <div className="absolute left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] rounded-full" style={{ 
                  bottom: '0.3vh',
                  width: '3vw',
                  height: '0.2vh'
                }} />
              </a>
              <a href="#services" className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '1vh',
                paddingBottom: '1vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}>
                Услуги
              </a>
              <a href="#portfolio" className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '1vh',
                paddingBottom: '1vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}>
                Примеры работ
              </a>
              <a href="#process" className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '1vh',
                paddingBottom: '1vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}>
                Как работаем
              </a>
              <a href="#contacts" className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '1vh',
                paddingBottom: '1vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}>
                Контакты
              </a>
              {isLoggedIn ? (
                <div className="flex items-center" style={{ gap: '1.5vw', marginLeft: '1.5vw' }}>
                  <p className="text-gray-700 font-medium" style={{ fontSize: '1.1vw' }}>Привет, {userName}!</p>
                  <button
                    onClick={onLogout}
                    className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white font-medium shadow-lg hover:shadow-xl transition-all"
                    style={{ 
                      paddingLeft: '2vw',
                      paddingRight: '2vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh',
                      borderRadius: '0.8vw',
                      fontSize: '1.1vw'
                    }}
                  >
                    Выйти
                  </button>
                </div>
              ) : (
                <button
                  onClick={onLogin}
                  className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white font-medium shadow-lg hover:shadow-xl transition-all"
                  style={{ 
                    marginLeft: '1.5vw',
                    paddingLeft: '2vw',
                    paddingRight: '2vw',
                    paddingTop: '1.2vh',
                    paddingBottom: '1.2vh',
                    borderRadius: '0.8vw',
                    fontSize: '1.1vw'
                  }}
                >
                  Войти в АИС
                </button>
              )}
            </nav>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && isMobile && (
          <div className="bg-white border-t border-gray-200" style={{ padding: '2vw' }}>
            <nav className="flex flex-col" style={{ gap: '1.5vh' }}>
              <a href="#main" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                fontSize: '1.3vw'
              }}>
                Главная
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-purple-600 hover:bg-purple-50 font-medium transition-colors" style={{ 
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                fontSize: '1.3vw'
              }}>
                О компании
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                fontSize: '1.3vw'
              }}>
                Услуги
              </a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                fontSize: '1.3vw'
              }}>
                Примеры работ
              </a>
              <a href="#process" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                fontSize: '1.3vw'
              }}>
                Как работаем
              </a>
              <a href="#contacts" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:bg-gray-50 transition-colors" style={{ 
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                fontSize: '1.3vw'
              }}>
                Контакты
              </a>
              {isLoggedIn ? (
                <div className="flex flex-col" style={{ gap: '1.5vh', marginTop: '1vh' }}>
                  <p className="text-gray-700 font-medium" style={{ fontSize: '1.3vw', padding: '1.5vh 1.5vw' }}>Привет, {userName}!</p>
                  <button
                    onClick={onLogout}
                    className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white font-medium shadow-lg hover:shadow-xl transition-all"
                    style={{ 
                      padding: '1.5vh 2vw',
                      borderRadius: '0.8vw',
                      fontSize: '1.3vw'
                    }}
                  >
                    Выйти
                  </button>
                </div>
              ) : (
                <button
                  onClick={onLogin}
                  className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white font-medium shadow-lg hover:shadow-xl transition-all"
                  style={{ 
                    marginTop: '1vh',
                    padding: '1.5vh 2vw',
                    borderRadius: '0.8vw',
                    fontSize: '1.3vw'
                  }}
                >
                  Войти в АИС
                </button>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="main" className="relative overflow-hidden bg-gradient-to-br from-[#a020f0] via-[#8b2fc9] to-[#1e5afc] text-white" style={{ 
        paddingTop: '8vh',
        paddingBottom: '8vh'
      }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bg-white rounded-full blur-3xl" style={{ 
            top: '5vh',
            left: '5vw',
            width: '20vw',
            height: '20vw'
          }} />
          <div className="absolute bg-white rounded-full blur-3xl" style={{ 
            bottom: '5vh',
            right: '5vw',
            width: '30vw',
            height: '30vw'
          }} />
        </div>
        <div className="mx-auto relative z-10" style={{ 
          maxWidth: '95vw',
          paddingLeft: '2vw',
          paddingRight: '2vw'
        }}>
          <div className="text-center mx-auto" style={{ maxWidth: '85vw' }}>
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full" style={{ 
              gap: '1vw',
              paddingLeft: '2vw',
              paddingRight: '2vw',
              paddingTop: '1.2vh',
              paddingBottom: '1.2vh',
              marginBottom: '3vh'
            }}>
              <svg className="text-white" style={{ width: '1.2vw', height: '1.2vw' }} fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M10.315 8.591l1.263 7.105c.011.067.002.136-.026.197a.267.267 0 01-.132.117.267.267 0 01-.247-.007l-2.983-2.238a.533.533 0 00-.64 0l-2.983 2.238a.267.267 0 01-.247.007.267.267 0 01-.132-.117.267.267 0 01-.026-.197l1.263-7.105" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 14.663c3.682 0 6.666-2.984 6.666-6.666S11.682 1.331 8 1.331 1.334 4.315 1.334 7.997 4.318 14.663 8 14.663z" />
              </svg>
              <span style={{ fontSize: '1.1vw' }}>Работаем с 2015 года • Более 500 клиентов ежемесячно</span>
            </div>

            <h1 className="font-bold leading-tight" style={{ 
              fontSize: '4vw',
              marginBottom: '2vh',
              lineHeight: '1.2'
            }}>
              Профессиональный ремонт техники в Калининграде
            </h1>
            <p className="leading-relaxed text-white/90" style={{ 
              fontSize: '1.8vw',
              marginBottom: '4vh',
              paddingLeft: '2vw',
              paddingRight: '2vw',
              lineHeight: '1.5'
            }}>
              Быстро, качественно, с гарантией до 12 месяцев. Сертифицированные специалисты, современное оборудование, оригинальные запчасти
            </p>

            <div className="flex justify-center" style={{ 
              gap: '2vw',
              marginBottom: '5vh',
              paddingLeft: '2vw',
              paddingRight: '2vw',
              flexDirection: isMobile ? 'column' : 'row'
            }}>
              <button
                onClick={() => onNavigate('public-request')}
                className="bg-white text-purple-600 font-bold shadow-lg hover:shadow-2xl transition-all"
                style={{ 
                  paddingLeft: '4vw',
                  paddingRight: '4vw',
                  paddingTop: '2vh',
                  paddingBottom: '2vh',
                  borderRadius: '1.2vw',
                  fontSize: '1.5vw',
                  minWidth: isMobile ? 'auto' : '20vw'
                }}
              >
                Оставить заявку
              </button>
              <a
                href="#services"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold hover:bg-white/20 transition-all"
                style={{ 
                  paddingLeft: '4vw',
                  paddingRight: '4vw',
                  paddingTop: '2vh',
                  paddingBottom: '2vh',
                  borderRadius: '1.2vw',
                  fontSize: '1.5vw',
                  minWidth: isMobile ? 'auto' : '20vw'
                }}
              >
                Наши услуги
              </a>
            </div>

            {/* Stats */}
            <div className="grid mx-auto" style={{ 
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: '1.5vw',
              maxWidth: '70vw'
            }}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl" style={{ padding: '2vw' }}>
                <p className="font-bold" style={{ fontSize: '3vw' }}>15+</p>
                <p className="text-white/80" style={{ fontSize: '1.1vw', marginTop: '0.5vh' }}>Специалистов</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl" style={{ padding: '2vw' }}>
                <p className="font-bold" style={{ fontSize: '3vw' }}>10+</p>
                <p className="text-white/80" style={{ fontSize: '1.1vw', marginTop: '0.5vh' }}>Лет опыта</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl" style={{ padding: '2vw' }}>
                <p className="font-bold" style={{ fontSize: '3vw' }}>500+</p>
                <p className="text-white/80" style={{ fontSize: '1.1vw', marginTop: '0.5vh' }}>Клиентов/мес</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl" style={{ padding: '2vw' }}>
                <p className="font-bold" style={{ fontSize: '3vw' }}>98%</p>
                <p className="text-white/80" style={{ fontSize: '1.1vw', marginTop: '0.5vh' }}>Довольных</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-gradient-to-b from-white to-gray-50" style={{ 
        paddingTop: '8vh',
        paddingBottom: '8vh'
      }}>
        <div className="mx-auto" style={{ 
          maxWidth: '90vw',
          paddingLeft: '3vw',
          paddingRight: '3vw'
        }}>
          <div className="text-center" style={{ marginBottom: '5vh' }}>
            <div className="inline-flex items-center bg-purple-100 rounded-full" style={{ 
              gap: '1vw',
              paddingLeft: '2vw',
              paddingRight: '2vw',
              paddingTop: '1.2vh',
              paddingBottom: '1.2vh',
              marginBottom: '2vh'
            }}>
              <svg className="text-purple-600" style={{ width: '1.2vw', height: '1.2vw' }} fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 14.663c3.682 0 6.666-2.984 6.666-6.666S11.682 1.331 8 1.331 1.334 4.315 1.334 7.997 4.318 14.663 8 14.663z" />
              </svg>
              <span className="text-purple-700 font-medium" style={{ fontSize: '1.1vw' }}>Наши услуги</span>
            </div>
            <h2 className="font-bold text-gray-900" style={{ fontSize: '3.5vw', marginBottom: '1.5vh' }}>Что мы ремонтируем</h2>
            <p className="text-gray-600 mx-auto" style={{ fontSize: '1.5vw', maxWidth: '60vw' }}>Полный спектр услуг по ремонту и обслуживанию цифровой техники</p>
          </div>

          <div className="grid" style={{ 
            gridTemplateColumns: isMobile ? '1fr' : (window.innerWidth < 1024 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)'),
            gap: '2vw'
          }}>
            {[
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h24M4 15h24M4 23h24" />
                  </svg>
                ),
                title: 'Ноутбуки',
                description: 'Ремонт материнских плат, замена экранов, клавиатур, чистка от пыли',
                gradient: 'from-[#9810fa] to-[#7e22ce]'
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 4h20v24H6V4z" />
                  </svg>
                ),
                title: 'Смартфоны',
                description: 'Замена дисплеев, аккумуляторов, разъемов, ремонт после попадания влаги',
                gradient: 'from-[#155dfc] to-[#0ea5e9]'
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h24v16H4V8z" />
                  </svg>
                ),
                title: 'Компьютеры',
                description: 'Сборка, апгрейд, диагностика, установка ПО, чистка системы охлаждения',
                gradient: 'from-[#8b5cf6] to-[#6366f1]'
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h20v12H6V12z" />
                  </svg>
                ),
                title: 'Планшеты',
                description: 'Замена сенсорных экранов, ремонт кнопок, замена аккумуляторов',
                gradient: 'from-[#ec4899] to-[#f43f5e]'
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 8h16v16H8V8z" />
                  </svg>
                ),
                title: 'Принтеры',
                description: 'Ремонт и обслуживание, заправка картриджей, устранение застреваний',
                gradient: 'from-[#10b981] to-[#14b8a6]'
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h24v20H4V6z" />
                  </svg>
                ),
                title: 'Мониторы',
                description: 'Ремонт матриц, блоков питания, устранение артефактов изображения',
                gradient: 'from-[#f59e0b] to-[#f97316]'
              },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all group" style={{ padding: '2.5vw' }}>
                <div className={`bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform text-white`} style={{ 
                  width: '6vw',
                  height: '6vw',
                  marginBottom: '1.5vh'
                }}>
                  {service.icon}
                </div>
                <h3 className="font-bold text-gray-900" style={{ fontSize: '1.8vw', marginBottom: '1vh' }}>{service.title}</h3>
                <p className="leading-relaxed text-gray-600" style={{ fontSize: '1.2vw' }}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="bg-white" style={{ 
        paddingTop: '8vh',
        paddingBottom: '8vh'
      }}>
        <div className="mx-auto" style={{ 
          maxWidth: '90vw',
          paddingLeft: '3vw',
          paddingRight: '3vw'
        }}>
          <div className="text-center" style={{ marginBottom: '5vh' }}>
            <div className="inline-flex items-center bg-blue-100 rounded-full" style={{ 
              gap: '1vw',
              paddingLeft: '2vw',
              paddingRight: '2vw',
              paddingTop: '1.2vh',
              paddingBottom: '1.2vh',
              marginBottom: '2vh'
            }}>
              <svg className="text-blue-600" style={{ width: '1.2vw', height: '1.2vw' }} fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 2v12m4-4l-4 4-4-4" />
              </svg>
              <span className="text-blue-600 font-medium" style={{ fontSize: '1.1vw' }}>Наш процесс</span>
            </div>
            <h2 className="font-bold text-gray-900" style={{ fontSize: '3.5vw', marginBottom: '1.5vh' }}>Как мы работаем</h2>
            <p className="text-gray-600 mx-auto" style={{ fontSize: '1.5vw', maxWidth: '60vw' }}>Простой и прозрачный процесс ремонта - от первого обращения до получения готового устройства</p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 bg-gradient-to-r from-[#a020f0] via-[#7e22ce] to-[#1e5afc] transform -translate-y-1/2 z-0" style={{ 
              display: !isMobile ? 'block' : 'none',
              height: '0.3vh',
              marginLeft: '10vw',
              marginRight: '10vw'
            }} />
            
            <div className="grid relative z-10" style={{ 
              gridTemplateColumns: isMobile ? '1fr' : (window.innerWidth < 1024 ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)'),
              gap: '2vw'
            }}>
              {[
                { 
                  step: '01', 
                  title: 'Приём заявки', 
                  desc: 'Оставьте заявку онлайн или принесите устройство в наш сервисный центр',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  ),
                  color: 'from-purple-500 to-purple-600'
                },
                { 
                  step: '02', 
                  title: 'Диагностика', 
                  desc: 'Бесплатная профессиональная диагностика за 30 минут. Определяем причину неисправности',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  ),
                  color: 'from-blue-500 to-blue-600'
                },
                { 
                  step: '03', 
                  title: 'Ремонт', 
                  desc: 'Выполняем ремонт с использованием качественных оригинальных запчастей и комплектующих',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  color: 'from-indigo-500 to-indigo-600'
                },
                { 
                  step: '04', 
                  title: 'Выдача', 
                  desc: 'Получите полностью рабочее устройство с официальной гарантией до 12 месяцев',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  color: 'from-green-500 to-green-600'
                },
              ].map((item, index) => (
                <div key={index} className="relative flex">
                  <div className="bg-white rounded-2xl border-2 border-gray-100 hover:border-purple-200 transition-all hover:shadow-xl group flex flex-col w-full h-full" style={{ padding: '2vw' }}>
                    {/* Step Number Badge */}
                    <div className="flex items-center justify-between" style={{ marginBottom: '1.5vh' }}>
                      <div className={`bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform flex-shrink-0`} style={{ 
                        width: '4vw',
                        height: '4vw'
                      }}>
                        {item.icon}
                      </div>
                      <div className="font-bold text-gray-100" style={{ fontSize: '2.5vw' }}>
                        {item.step}
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-gray-900" style={{ fontSize: '1.5vw', marginBottom: '1vh' }}>{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed flex-grow" style={{ fontSize: '1.1vw', marginBottom: '1.5vh' }}>{item.desc}</p>
                    
                    {/* Duration Badge */}
                    <div className="mt-auto inline-flex items-center bg-gray-50 rounded-full" style={{ 
                      gap: '0.8vw',
                      paddingLeft: '1.2vw',
                      paddingRight: '1.2vw',
                      paddingTop: '0.8vh',
                      paddingBottom: '0.8vh',
                      width: 'fit-content'
                    }}>
                      <svg className="text-gray-500" style={{ width: '1vw', height: '1vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-600 font-medium" style={{ fontSize: '1vw' }}>
                        {index === 0 ? '5 минут' : index === 1 ? '30 минут' : index === 2 ? '1-2 дня' : 'Сразу'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border border-purple-100">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Экспресс-ремонт</h4>
              <p className="text-base text-gray-600">Срочный ремонт за 24 часа с доплатой 30%</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Гарантия качества</h4>
              <p className="text-base text-gray-600">До 12 месяцев гарантии на все виды работ</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 border border-green-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Удобная оплата</h4>
              <p className="text-base text-gray-600">Наличные, карты, безналичный расчет</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-100 rounded-full mb-6">
                <svg className="w-5 h-5 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 14.663c3.682 0 6.666-2.984 6.666-6.666S11.682 1.331 8 1.331 1.334 4.315 1.334 7.997 4.318 14.663 8 14.663z" />
                </svg>
                <span className="text-base text-purple-700 font-medium">С 2015 года</span>
              </div>

              <h2 className="text-5xl font-bold text-gray-900 mb-6">Наша история</h2>
              
              <p className="text-lg leading-relaxed text-gray-600 mb-5">
                Компания «Озон Калининград» была основана в 2015 году группой энтузиастов, увлеченных современными технологиями и желающих предоставлять качественные услуги по ремонту электроники в нашем регионе.
              </p>

              <p className="text-lg leading-relaxed text-gray-600 mb-5">
                За годы работы мы выросли из небольшой мастерской в крупный сервисный центр с современным оборудованием и командой профессионалов.
              </p>

              <div className="grid grid-cols-2 gap-5 mt-10">
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <p className="text-4xl font-bold text-purple-600">5000+</p>
                  <p className="text-base text-gray-600 mt-2">Выполненных ремонтов</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <p className="text-4xl font-bold text-blue-600">24ч</p>
                  <p className="text-base text-gray-600 mt-2">Средний срок ремонта</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-[600px] relative">
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent p-10">
                    <h3 className="text-3xl font-bold text-white mb-2">Наш офис в центре города</h3>
                    <p className="text-lg text-white/90">г. Калининград, ул. Советская, 15</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-100 rounded-full mb-6">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 2v12m4-4l-4 4-4-4" />
              </svg>
              <span className="text-base text-purple-700 font-medium">Портфолио</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Примеры наших работ</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Успешно выполненные ремонты различной сложности</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Восстановление MacBook Pro',
                device: 'MacBook Pro 16" 2021',
                problem: 'Залитие кофе, не включается',
                result: 'Полностью восстановлено',
                duration: '3 дня',
                cost: 35000,
                category: 'Сложный ремонт'
              },
              {
                title: 'Замена дисплея iPhone',
                device: 'iPhone 14 Pro Max',
                problem: 'Разбит экран, не работает Face ID',
                result: 'Face ID работает корректно',
                duration: '2 часа',
                cost: 28000,
                category: 'Замена экрана'
              },
              {
                title: 'Апгрейд Gaming PC',
                device: 'Custom Gaming PC',
                problem: 'Низкая производительность',
                result: 'Производительность +250%',
                duration: '1 день',
                cost: 45000,
                category: 'Модернизация'
              }
            ].map((work, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                  <div className="absolute top-6 right-6 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md">
                    <p className="text-sm font-medium text-gray-600">{work.category}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{work.title}</h3>
                    <p className="text-base text-white/90">{work.device}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-3 mb-5">
                    <div className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <p className="text-sm text-gray-600">{work.problem}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm text-gray-600">{work.result}</p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm">{work.duration}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-purple-600">{work.cost.toLocaleString('ru-RU')} ₽</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#portfolio"
              className="px-10 py-4 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all inline-flex items-center gap-3"
            >
              Смотреть все работы
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer id="contacts" className="bg-gray-900 text-white py-20">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] rounded-2xl flex items-center justify-center">
                  <span className="font-bold text-xl">О</span>
                </div>
                <div>
                  <span className="text-xl font-bold">Озон Калининград</span>
                  <p className="text-sm text-white/60">Ремонт техники</p>
                </div>
              </div>
              <p className="text-base text-white/70 mb-5">Профессиональный ремонт цифровой техники с 2015 года</p>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                  </svg>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 2.558-4.892 2.099-.144 6.782-.144 8.883 0C18.718 7.264 18.982 8.378 19 12c-.018 3.629-.285 4.736-2.559 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z"/>
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">Навигация</h3>
              <ul className="space-y-3 text-base text-white/70">
                <li><button onClick={() => onNavigate('about-company')} className="hover:text-white transition-colors">О компании</button></li>
                <li><a href="#services" className="hover:text-white transition-colors">Услуги</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Примеры работ</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">Как работаем</a></li>
                <li><a href="#contacts" className="hover:text-white transition-colors">Контакты</a></li>
                <li><button onClick={() => onNavigate('public-request')} className="hover:text-white transition-colors">Оставить заявку</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">Контакты</h3>
              <ul className="space-y-4 text-base text-white/70">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>г. Калининград, ул. Советская, 15</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>info@ozon-repair.ru</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+7 (4012) 555-000</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-10 text-center text-base text-white/70">
            <p>© 2015-2024 ООО «Озон Калининград». Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}