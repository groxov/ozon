export default function CalendarPage() {
  const events = [
    { id: 1, time: '09:00', duration: '1ч', client: 'Петров А.И.', service: 'Ремонт MacBook', master: 'Смирнов В.А.' },
    { id: 2, time: '10:30', duration: '2ч', client: 'Сидорова М.П.', service: 'Замена экрана iPhone', master: 'Кузнецов А.Н.' },
    { id: 3, time: '13:00', duration: '1.5ч', client: 'Иванов Д.С.', service: 'Диагностика ПК', master: 'Морозов И.П.' },
    { id: 4, time: '15:00', duration: '1ч', client: 'Козлова Е.В.', service: 'Чистка ноутбука', master: 'Смирнов В.А.' },
    { id: 5, time: '16:30', duration: '2ч', client: 'Новиков А.В.', service: 'Замена батареи', master: 'Кузнецов А.Н.' },
  ];

  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const dates = [23, 24, 25, 26, 27, 28, 29];

  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">Календарь</h1>
          <p className="text-xs sm:text-sm md:text-sm lg:text-base text-gray-500 mt-1 sm:mt-1.5">Расписание работ и встреч</p>
        </div>
        <button className="px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 lg:py-3 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white rounded-md sm:rounded-lg lg:rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-sm lg:text-base">
          <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добавить событие
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-3.5 md:gap-4 lg:gap-5">
        {/* Calendar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5">
              <h3 className="text-sm sm:text-base md:text-base lg:text-lg font-bold text-gray-900">Ноябрь 2024</h3>
              <div className="flex gap-1.5 sm:gap-2">
                <button className="p-1.5 sm:p-2 hover:bg-gray-50 rounded-md sm:rounded-lg transition-colors">
                  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="p-1.5 sm:p-2 hover:bg-gray-50 rounded-md sm:rounded-lg transition-colors">
                  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-2 mb-2 sm:mb-3">
              {days.map((day, index) => (
                <div key={index} className="text-center text-xs sm:text-xs md:text-xs font-medium text-gray-500 py-1 sm:py-1.5">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-2">
              {dates.map((date, index) => (
                <button
                  key={index}
                  className={`aspect-square rounded-md sm:rounded-lg text-xs sm:text-sm md:text-sm font-medium transition-all ${
                    date === 26
                      ? 'bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white shadow-sm'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  {date}
                </button>
              ))}
            </div>

            <div className="mt-4 sm:mt-5 md:mt-6 pt-4 sm:pt-5 border-t border-gray-100 space-y-2 sm:space-y-2.5">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-r from-[#a020f0] to-[#1e5afc]" />
                <span className="text-xs sm:text-sm text-gray-600">Ремонты</span>
                <span className="ml-auto text-xs sm:text-sm font-medium text-gray-900">5</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500" />
                <span className="text-xs sm:text-sm text-gray-600">Диагностика</span>
                <span className="ml-auto text-xs sm:text-sm font-medium text-gray-900">2</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                <span className="text-xs sm:text-sm text-gray-600">Выдача</span>
                <span className="ml-auto text-xs sm:text-sm font-medium text-gray-900">3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Events */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-sm border border-gray-200">
            <h3 className="text-sm sm:text-base md:text-base lg:text-lg xl:text-xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-5">События на 26 ноября</h3>

            <div className="space-y-2.5 sm:space-y-3 md:space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-2.5 sm:gap-3 md:gap-4 p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl bg-gray-50 border border-gray-100 hover:border-purple-200 transition-all"
                >
                  <div className="flex-shrink-0 w-12 sm:w-14 md:w-16 text-center">
                    <p className="text-xs sm:text-sm md:text-base font-bold text-purple-600">{event.time}</p>
                    <p className="text-xs text-gray-500">{event.duration}</p>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 sm:gap-3 md:gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-900 mb-0.5 sm:mb-1 truncate">{event.service}</p>
                        <p className="text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2 truncate">{event.client}</p>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <span className="text-xs sm:text-xs md:text-sm text-gray-500 truncate">{event.master}</span>
                        </div>
                      </div>

                      <button className="p-1.5 sm:p-2 hover:bg-white rounded-md sm:rounded-lg transition-colors flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
