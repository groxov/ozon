import { useState } from 'react';
import { mockRequests } from '../data/mockData';

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const totalRevenue = mockRequests
    .filter(r => r.estimatedCost && r.status === 'completed')
    .reduce((sum, r) => sum + (r.estimatedCost || 0), 0);

  const avgRepairTime = 3.2; // дней
  const completionRate = (mockRequests.filter(r => r.status === 'completed').length / mockRequests.length) * 100;

  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-900 font-bold">Отчеты и аналитика</h1>
          <p className="text-xs sm:text-sm md:text-sm lg:text-base text-gray-500 mt-1 sm:mt-1.5">Статистика работы сервисного центра</p>
        </div>
        <div className="flex gap-2 sm:gap-2.5">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">За неделю</option>
            <option value="month">За месяц</option>
            <option value="quarter">За квартал</option>
            <option value="year">За год</option>
          </select>
          <button className="px-3 sm:px-4 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-2 bg-blue-600 text-white rounded-md sm:rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-sm">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Экспорт
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 md:gap-4">
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 mb-1.5 sm:mb-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600">Общий доход</p>
          </div>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 font-bold">{totalRevenue.toLocaleString('ru-RU')} ₽</p>
          <p className="text-xs text-green-600 mt-1 sm:mt-1.5">+12% к прошлому периоду</p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 mb-1.5 sm:mb-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600">Всего заявок</p>
          </div>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 font-bold">{mockRequests.length}</p>
          <p className="text-xs text-blue-600 mt-1 sm:mt-1.5">+8% к прошлому периоду</p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 mb-1.5 sm:mb-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600">Срок ремонта</p>
          </div>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 font-bold">{avgRepairTime} дн.</p>
          <p className="text-xs text-green-600 mt-1 sm:mt-1.5">-0.5 дн. к прошлому периоду</p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 mb-1.5 sm:mb-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600">Процент выполнения</p>
          </div>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 font-bold">{completionRate.toFixed(1)}%</p>
          <p className="text-xs text-green-600 mt-1 sm:mt-1.5">+3% к прошлому периоду</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-3.5 md:gap-4">
        {/* Revenue by Month */}
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Доход по месяцам</h3>
          <div className="space-y-2 sm:space-y-2.5">
            {[
              { month: 'Июнь', amount: 185000 },
              { month: 'Июль', amount: 220000 },
              { month: 'Август', amount: 195000 },
              { month: 'Сентябрь', amount: 245000 },
              { month: 'Октябрь', amount: 280000 },
              { month: 'Ноябрь', amount: 315000 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                  <span className="text-gray-700">{item.month}</span>
                  <span className="text-gray-900 font-medium">{item.amount.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                  <div
                    className="h-1.5 sm:h-2 rounded-full bg-green-600 transition-all duration-300"
                    style={{ width: `${(item.amount / 315000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Services */}
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Популярные услуги</h3>
          <div className="space-y-2.5 sm:space-y-3">
            {[
              { service: 'Замена экрана', count: 45, percent: 100 },
              { service: 'Ремонт материнской платы', count: 32, percent: 71 },
              { service: 'Замена батареи', count: 28, percent: 62 },
              { service: 'Чистка от пыли', count: 24, percent: 53 },
              { service: 'Установка ПО', count: 18, percent: 40 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                  <span className="text-gray-700 truncate pr-2">{item.service}</span>
                  <span className="text-gray-900 font-medium flex-shrink-0">{item.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                  <div
                    className="h-1.5 sm:h-2 rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Report */}
      <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
        <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Детальная статистика</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          <div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600 mb-2 sm:mb-2.5 font-medium">По типам устройств</p>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Ноутбуки</span>
                <span className="text-gray-900 font-medium">35%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Смартфоны</span>
                <span className="text-gray-900 font-medium">28%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Компьютеры</span>
                <span className="text-gray-900 font-medium">22%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Другое</span>
                <span className="text-gray-900 font-medium">15%</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600 mb-2 sm:mb-2.5 font-medium">По приоритету</p>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Высокий</span>
                <span className="text-red-700 font-medium">20%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Средний</span>
                <span className="text-yellow-700 font-medium">50%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700">Низкий</span>
                <span className="text-gray-700 font-medium">30%</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-600 mb-2 sm:mb-2.5 font-medium">Эффективность сотрудников</p>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700 truncate pr-2">Смирнов В.А.</span>
                <span className="text-green-700 font-medium flex-shrink-0">95%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700 truncate pr-2">Кузнецов А.Н.</span>
                <span className="text-green-700 font-medium flex-shrink-0">92%</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-700 truncate pr-2">Морозов И.П.</span>
                <span className="text-green-700 font-medium flex-shrink-0">88%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
