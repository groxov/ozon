import { mockEmployees } from '../data/mockData';

export default function EmployeesPage() {
  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-900 font-bold">Сотрудники</h1>
          <p className="text-xs sm:text-sm md:text-sm lg:text-base text-gray-500 mt-1 sm:mt-1.5">Управление персоналом сервисного центра</p>
        </div>
        <button className="px-3 sm:px-4 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-2 bg-blue-600 text-white rounded-md sm:rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-sm">
          <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добавить сотрудника
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5 md:gap-4">
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <p className="text-xs sm:text-sm md:text-sm text-gray-600">Всего сотрудников</p>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 mt-1 sm:mt-1.5 font-bold">{mockEmployees.length}</p>
        </div>
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <p className="text-xs sm:text-sm md:text-sm text-gray-600">Активных</p>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 mt-1 sm:mt-1.5 font-bold">{mockEmployees.filter(e => e.status === 'active').length}</p>
        </div>
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-200">
          <p className="text-xs sm:text-sm md:text-sm text-gray-600">Мастеров</p>
          <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-900 mt-1 sm:mt-1.5 font-bold">{mockEmployees.filter(e => e.role === 'Мастер').length}</p>
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Сотрудник</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Должность</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Контакты</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Активные заявки</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Статус</th>
                <th className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-700 text-xs sm:text-sm md:text-sm font-semibold">{employee.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm md:text-sm text-gray-900 font-medium truncate">{employee.name}</p>
                        <p className="text-xs text-gray-500 truncate">ID: {employee.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <p className="text-xs sm:text-sm md:text-sm text-gray-900 font-medium">{employee.role}</p>
                    <p className="text-xs text-gray-500 truncate">{employee.specialization}</p>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <p className="text-xs sm:text-sm md:text-sm text-gray-700 truncate">{employee.phone}</p>
                    <p className="text-xs text-gray-500 truncate">{employee.email}</p>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <span className="text-xs sm:text-sm md:text-sm text-gray-900 font-medium">{employee.activeRequests}</span>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <span className={`px-2 py-0.5 sm:py-1 rounded-full text-xs ${
                      employee.status === 'active' ? 'bg-green-100 text-green-700' :
                      employee.status === 'busy' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {employee.status === 'active' ? 'Доступен' :
                       employee.status === 'busy' ? 'Занят' :
                       'Не в сети'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 md:py-3">
                    <button className="text-xs sm:text-sm md:text-sm text-blue-600 hover:text-blue-700 font-medium">Подробнее</button>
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
