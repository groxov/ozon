import { useState } from 'react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'security'>('general');

  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-900 font-bold">Настройки системы</h1>
        <p className="text-xs sm:text-sm md:text-sm lg:text-base text-gray-500 mt-1 sm:mt-1.5">Управление параметрами АИС</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="flex gap-2 sm:gap-3 md:gap-4 px-3 sm:px-4 md:px-6 min-w-max">
            <button
              onClick={() => setActiveTab('general')}
              className={`py-2.5 sm:py-3 md:py-4 px-2 sm:px-3 border-b-2 transition-colors text-xs sm:text-sm md:text-sm whitespace-nowrap ${
                activeTab === 'general'
                  ? 'border-blue-600 text-blue-600 font-medium'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Общие
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`py-2.5 sm:py-3 md:py-4 px-2 sm:px-3 border-b-2 transition-colors text-xs sm:text-sm md:text-sm whitespace-nowrap ${
                activeTab === 'notifications'
                  ? 'border-blue-600 text-blue-600 font-medium'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Уведомления
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`py-2.5 sm:py-3 md:py-4 px-2 sm:px-3 border-b-2 transition-colors text-xs sm:text-sm md:text-sm whitespace-nowrap ${
                activeTab === 'security'
                  ? 'border-blue-600 text-blue-600 font-medium'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Безопасность
            </button>
          </nav>
        </div>

        <div className="p-3 sm:p-4 md:p-5 lg:p-6">
          {activeTab === 'general' && (
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div>
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Информация о компании</h3>
                <div className="space-y-3 sm:space-y-3.5 md:space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Название компании</label>
                    <input
                      type="text"
                      defaultValue="ООО «Озон Калининград»"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 md:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Телефон</label>
                      <input
                        type="tel"
                        defaultValue="+7 (4012) 555-000"
                        className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Email</label>
                      <input
                        type="email"
                        defaultValue="info@ozon-kaliningrad.ru"
                        className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Адрес</label>
                    <input
                      type="text"
                      defaultValue="г. Калининград, ул. Ленинский проспект, д. 123"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-5 md:pt-6 border-t border-gray-200">
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Рабочие часы</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 md:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Начало работы</label>
                    <input
                      type="time"
                      defaultValue="09:00"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Конец работы</label>
                    <input
                      type="time"
                      defaultValue="18:00"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div>
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Email уведомления</h3>
                <div className="space-y-2.5 sm:space-y-3">
                  {[
                    { label: 'Новая заявка', checked: true },
                    { label: 'Изменение статуса заявки', checked: true },
                    { label: 'Назначение исполнителя', checked: false },
                    { label: 'Завершение ремонта', checked: true },
                  ].map((item, index) => (
                    <label key={index} className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <input
                        type="checkbox"
                        defaultChecked={item.checked}
                        className="w-4 h-4 sm:w-4 sm:h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-xs sm:text-sm md:text-sm text-gray-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 sm:pt-5 md:pt-6 border-t border-gray-200">
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Push уведомления</h3>
                <div className="space-y-2.5 sm:space-y-3">
                  {[
                    { label: 'Критические заявки', checked: true },
                    { label: 'Просроченные заявки', checked: true },
                    { label: 'Новые сообщения', checked: false },
                  ].map((item, index) => (
                    <label key={index} className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <input
                        type="checkbox"
                        defaultChecked={item.checked}
                        className="w-4 h-4 sm:w-4 sm:h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-xs sm:text-sm md:text-sm text-gray-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div>
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Смена пароля</h3>
                <div className="space-y-3 sm:space-y-3.5 md:space-y-4 max-w-full sm:max-w-md">
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Текущий пароль</label>
                    <input
                      type="password"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Новый пароль</label>
                    <input
                      type="password"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm md:text-sm text-gray-700 mb-1 sm:mb-1.5">Подтвердите пароль</label>
                    <input
                      type="password"
                      className="w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="px-3 sm:px-4 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-2 bg-blue-600 text-white rounded-md sm:rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm md:text-sm">
                    Изменить пароль
                  </button>
                </div>
              </div>

              <div className="pt-4 sm:pt-5 md:pt-6 border-t border-gray-200">
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">Двухфакторная аутентификация</h3>
                <div className="flex items-center justify-between max-w-full sm:max-w-md">
                  <div className="flex-1 min-w-0 pr-2">
                    <p className="text-xs sm:text-sm md:text-sm text-gray-700">Включить 2FA</p>
                    <p className="text-xs text-gray-500 mt-0.5 sm:mt-1">Дополнительная защита вашего аккаунта</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-9 h-5 sm:w-11 sm:h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 sm:peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 sm:after:h-5 sm:after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="pt-4 sm:pt-5 md:pt-6 border-t border-gray-200">
                <h3 className="text-sm sm:text-base md:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3 font-semibold">История входов</h3>
                <div className="space-y-2 sm:space-y-2.5 md:space-y-3">
                  {[
                    { date: '26 ноября 2024, 09:15', ip: '192.168.1.1', device: 'Chrome, Windows' },
                    { date: '25 ноября 2024, 18:32', ip: '192.168.1.1', device: 'Chrome, Windows' },
                    { date: '25 ноября 2024, 09:05', ip: '192.168.1.1', device: 'Chrome, Windows' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 rounded-md sm:rounded-lg">
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-xs sm:text-sm md:text-sm text-gray-900 truncate">{item.date}</p>
                        <p className="text-xs text-gray-500 truncate">{item.ip} • {item.device}</p>
                      </div>
                      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row justify-end gap-2 sm:gap-2.5 md:gap-3">
          <button className="px-3 sm:px-4 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-2 text-gray-700 bg-white border border-gray-300 rounded-md sm:rounded-lg hover:bg-gray-50 transition-colors text-xs sm:text-sm md:text-sm">
            Отмена
          </button>
          <button className="px-3 sm:px-4 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-2 bg-blue-600 text-white rounded-md sm:rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm md:text-sm">
            Сохранить изменения
          </button>
        </div>
      </div>
    </div>
  );
}
