import { mockEmployees } from '../data/mockData';

interface AboutCompanyPageProps {
  onNavigate?: (page: string) => void;
}

export default function AboutCompanyPage({ onNavigate }: AboutCompanyPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header with Back Button */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="flex justify-between items-center h-20">
            <button
              onClick={() => onNavigate?.('landing')}
              className="flex items-center gap-3 text-gray-700 hover:text-purple-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-lg font-semibold">Вернуться на главную</span>
            </button>
            
            <div className="flex items-center" style={{ gap: '1.5vw' }}>
              <div className="bg-gradient-to-br from-[#a020f0] to-[#1e5afc] shadow-lg flex items-center justify-center" style={{ 
                width: '3.5vw',
                height: '3.5vw',
                borderRadius: '0.9vw'
              }}>
                <span className="text-white font-bold" style={{ fontSize: '1.8vw' }}>О</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900" style={{ fontSize: '1.5vw' }}>Озон Калининград</h1>
                <p className="text-gray-500" style={{ fontSize: '1.1vw' }}>Ремонт техники</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#a020f0] via-[#8b2fc9] to-[#1e5afc] text-white py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-[1600px] mx-auto px-12 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full mb-8">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 14.663c3.682 0 6.666-2.984 6.666-6.666S11.682 1.331 8 1.331 1.334 4.315 1.334 7.997 4.318 14.663 8 14.663z" />
              </svg>
              <span className="text-base">С 2015 года на рынке</span>
            </div>
            <h1 className="text-6xl font-bold leading-tight mb-6">О нашей компании</h1>
            <p className="text-2xl leading-relaxed text-white/90">
              Мы — команда профессионалов, которая более 9 лет помогает жителям Калининграда решать проблемы с цифровой техникой
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-100 rounded-full mb-6">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 2v12m4-4l-4 4-4-4" />
                </svg>
                <span className="text-base text-purple-700 font-medium">История</span>
              </div>
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Наш путь</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Компания <strong className="text-gray-900">«Озон Калининград»</strong> была основана в 2015 году группой энтузиастов, увлеченных современными технологиями. Начинали мы с небольшой мастерской площадью всего 30 квадратных метров и двумя мастерами.
                </p>
                <p>
                  За 9 лет работы мы выросли в крупнейший сервисный центр региона. Сегодня в нашей команде работает <strong className="text-gray-900">15 сертифицированных специалистов</strong>, а наш офис занимает более 200 квадратных метров в центре города.
                </p>
                <p>
                  Мы обслуживаем более <strong className="text-gray-900">500 клиентов ежемесячно</strong> и выполнили свыше <strong className="text-gray-900">5000 успешных ремонтов</strong>. Наша миссия — делать ремонт техники доступным, быстрым и качественным для каждого.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 mt-10">
                <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border-2 border-purple-100">
                  <p className="text-4xl font-bold text-purple-600 mb-2">2015</p>
                  <p className="text-base text-gray-600">Год основания</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border-2 border-blue-100">
                  <p className="text-4xl font-bold text-blue-600 mb-2">200м²</p>
                  <p className="text-base text-gray-600">Площадь офиса</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-[600px] relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-[#a020f0] to-[#1e5afc] rounded-3xl flex items-center justify-center mx-auto mb-6">
                        <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <p className="text-2xl font-bold text-gray-400">Фото офиса</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Наши ценности</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Принципы, которыми мы руководствуемся каждый день</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-10 text-white">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Клиентоориентированность</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                Интересы клиента всегда на первом месте. Мы стремимся не просто решить проблему, но и превзойти ожидания.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-10 text-white">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Качество</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                Используем только проверенные технологии и оригинальные комплектующие. Каждая работа — это наша репутация.
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-10 text-white">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Прозрачность</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                Честная оценка стоимости, открытое информирование о ходе ремонта. Никаких скрытых платежей.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-100 rounded-full mb-6">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M10.664 13.997v-1.334c0-.707-.281-1.385-.781-1.886a2.665 2.665 0 00-1.886-.781H3.999c-.707 0-1.386.281-1.886.781a2.665 2.665 0 00-.78 1.886v1.334" />
              </svg>
              <span className="text-base text-blue-600 font-medium">Команда</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Наши специалисты</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Профессионалы с многолетним опытом и сертификатами</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockEmployees.filter(emp => emp.position !== 'Администратор').map((employee) => (
              <div key={employee.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                <div className="h-72 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#a020f0] to-[#1e5afc] rounded-full flex items-center justify-center">
                      <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 px-4 py-2 bg-green-500 text-white rounded-xl shadow-md text-sm font-medium">
                    {employee.status === 'active' ? 'Работает' : 'Не активен'}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{employee.name}</h3>
                  <p className="text-base text-purple-600 font-medium mb-4">{employee.position}</p>
                  <p className="text-base text-gray-600 mb-4">{employee.specialization}</p>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-500">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm">Выполнено</span>
                      </div>
                      <span className="text-2xl font-bold text-purple-600">{employee.completedRepairs}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#a020f0] to-[#1e5afc] text-white">
        <div className="max-w-[1600px] mx-auto px-12 text-center">
          <h2 className="text-5xl font-bold mb-6">Доверьте ремонт профессионалам</h2>
          <p className="text-2xl mb-10 max-w-3xl mx-auto">
            Более 5000 успешных ремонтов, 98% довольных клиентов, гарантия до 12 месяцев
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-white text-purple-600 text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all">
              Оставить заявку
            </button>
            <a href="tel:+74012555000" className="px-10 py-5 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white text-lg font-semibold rounded-xl hover:bg-white/20 transition-all">
              +7 (4012) 555-000
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}