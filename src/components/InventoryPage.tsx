import { useState } from 'react';

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const inventory = [
    { id: 'INV-001', name: 'Дисплей iPhone 13 Pro', category: 'Экраны', quantity: 15, minQuantity: 5, price: 15000, status: 'in_stock' },
    { id: 'INV-002', name: 'Аккумулятор Samsung Galaxy S23', category: 'Батареи', quantity: 8, minQuantity: 10, price: 3500, status: 'low_stock' },
    { id: 'INV-003', name: 'Клавиатура MacBook Pro 14"', category: 'Клавиатуры', quantity: 3, minQuantity: 5, price: 12000, status: 'low_stock' },
    { id: 'INV-004', name: 'Материнская плата HP EliteDesk', category: 'Платы', quantity: 0, minQuantity: 2, price: 25000, status: 'out_of_stock' },
    { id: 'INV-005', name: 'Блок питания 65W USB-C', category: 'Зарядки', quantity: 25, minQuantity: 10, price: 2500, status: 'in_stock' },
    { id: 'INV-006', name: 'Термопаста Arctic MX-4', category: 'Расходники', quantity: 12, minQuantity: 5, price: 450, status: 'in_stock' },
    { id: 'INV-007', name: 'SSD 512GB Samsung', category: 'Накопители', quantity: 6, minQuantity: 8, price: 5500, status: 'low_stock' },
    { id: 'INV-008', name: 'Оперативная память 16GB DDR4', category: 'Память', quantity: 18, minQuantity: 10, price: 4200, status: 'in_stock' },
  ];

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalValue = inventory.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const lowStockItems = inventory.filter(item => item.status === 'low_stock' || item.status === 'out_of_stock').length;

  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">Инвентарь</h1>
          <p className="text-xs sm:text-sm md:text-sm lg:text-base text-gray-500 mt-1 sm:mt-1.5">Управление запчастями и комплектующими</p>
        </div>
        <button className="px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 lg:py-3 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white rounded-md sm:rounded-lg lg:rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-sm lg:text-base">
          <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добавить позицию
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5 md:gap-4">
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs sm:text-sm md:text-sm text-gray-600">Всего позиций</p>
              <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-gray-900 mt-1 sm:mt-1.5">{inventory.length}</p>
            </div>
            <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs sm:text-sm md:text-sm text-gray-600">Общая стоимость</p>
              <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-gray-900 mt-1 sm:mt-1.5">{totalValue.toLocaleString('ru-RU')} ₽</p>
            </div>
            <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-green-50 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs sm:text-sm md:text-sm text-gray-600">Требует заказа</p>
              <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-gray-900 mt-1 sm:mt-1.5">{lowStockItems}</p>
            </div>
            <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-red-50 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-3.5 md:p-4 shadow-sm border border-gray-200">
        <div className="relative">
          <svg className="absolute left-2.5 sm:left-3 md:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Поиск по названию или категории..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 sm:pl-10 md:pl-12 pr-3 sm:pr-4 py-1.5 sm:py-2 md:py-2.5 text-xs sm:text-sm md:text-sm border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Артикул</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Название</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Категория</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Количество</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Цена</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Статус</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm md:text-sm font-medium text-gray-900">{item.id}</td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <p className="text-xs sm:text-sm md:text-sm font-medium text-gray-900 truncate">{item.name}</p>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <span className="px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="text-xs sm:text-sm md:text-sm font-medium text-gray-900">{item.quantity}</span>
                      <span className="text-xs text-gray-500">/ мин. {item.minQuantity}</span>
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm md:text-sm font-medium text-gray-900">
                    {item.price.toLocaleString('ru-RU')} ₽
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <span className={`px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium ${
                      item.status === 'in_stock' ? 'bg-green-50 text-green-700' :
                      item.status === 'low_stock' ? 'bg-amber-50 text-amber-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                      {item.status === 'in_stock' ? 'В наличии' :
                       item.status === 'low_stock' ? 'Заканчивается' :
                       'Нет в наличии'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <button className="text-xs sm:text-sm md:text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors">
                      Изменить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
