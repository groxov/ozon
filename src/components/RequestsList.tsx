import React, { useState, useEffect } from 'react';
import { RepairRequest, RequestStatus, Priority } from '../types';
import { useRequests } from '../hooks/useRequests';
import { StatusBadge, PriorityBadge } from './common/StatusBadge';

interface RequestsListProps {
  onViewRequest: (request: RepairRequest) => void;
}

export default function RequestsList({ onViewRequest }: RequestsListProps) {
  const { requests } = useRequests();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.deviceModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.clientPhone.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleExport = () => {
    const csvContent = [
      ['Номер', 'Клиент', 'Телефон', 'Устройство', 'Модель', 'Проблема', 'Приоритет', 'Статус', 'Дата создания'].join(','),
      ...filteredRequests.map(r => [
        r.id,
        r.clientName,
        r.clientPhone,
        r.deviceType,
        r.deviceModel,
        `"${r.problem.replace(/"/g, '""')}"`,
        r.priority,
        r.status,
        r.createdAt.toLocaleDateString('ru-RU')
      ].join(','))
    ].join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `заявки_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
      {/* Filters */}
      <div className="bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200" style={{ borderRadius: '1.2vw', padding: '2vw' }}>
        <div className="grid" style={{ 
          gridTemplateColumns: isDesktop ? '2fr 1fr 1fr' : '1fr',
          gap: '1.5vw'
        }}>
          <div style={{ gridColumn: isDesktop ? 'span 1' : 'span 1' }}>
            <div className="relative">
              <svg className="absolute top-1/2 transform -translate-y-1/2 text-gray-400" style={{ left: '1.5vw', width: '1.5vw', height: '1.5vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Поиск..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all placeholder:text-gray-400 bg-white"
                style={{ 
                  paddingLeft: '4vw', 
                  paddingRight: searchQuery ? '3vw' : '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 transform -translate-y-1/2 hover:bg-gray-100 transition-colors"
                  style={{ right: '1vw', padding: '0.5vw', borderRadius: '0.3vw' }}
                  aria-label="Очистить поиск"
                >
                  <svg className="text-gray-400" style={{ width: '1.2vw', height: '1.2vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as RequestStatus | 'all')}
              className="w-full border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white appearance-none cursor-pointer hover:border-gray-400"
              style={{ 
                paddingLeft: '1.5vw',
                paddingRight: '1.5vw',
                paddingTop: '1.2vh',
                paddingBottom: '1.2vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}
            >
              <option value="all">Все статусы</option>
              <option value="new">Новые</option>
              <option value="in_progress">В работе</option>
              <option value="waiting_parts">Ожидание запчастей</option>
              <option value="completed">Выполнено</option>
              <option value="cancelled">Отменено</option>
            </select>
          </div>

          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as Priority | 'all')}
              className="w-full border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white appearance-none cursor-pointer hover:border-gray-400"
              style={{ 
                paddingLeft: '1.5vw',
                paddingRight: '1.5vw',
                paddingTop: '1.2vh',
                paddingBottom: '1.2vh',
                borderRadius: '0.8vw',
                fontSize: '1.1vw'
              }}
            >
              <option value="all">Все приоритеты</option>
              <option value="high">Высокий</option>
              <option value="medium">Средний</option>
              <option value="low">Низкий</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-200" style={{ 
          marginTop: '2vh',
          paddingTop: '2vh',
          gap: '1.5vw'
        }}>
          <div className="flex items-center" style={{ gap: '1vw' }}>
            <span className="text-gray-600" style={{ fontSize: '1vw' }}>Найдено:</span>
            <span className="font-semibold text-gray-900 bg-gray-100 rounded" style={{ 
              fontSize: '1vw',
              paddingLeft: '1vw',
              paddingRight: '1vw',
              paddingTop: '0.3vh',
              paddingBottom: '0.3vh'
            }}>
              {filteredRequests.length}
            </span>
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center text-white bg-gradient-to-r from-[#a020f0] to-[#1e5afc] hover:from-[#8b1ed6] hover:to-[#1550e0] transition-all shadow-sm hover:shadow-md active:scale-95"
            style={{ 
              gap: '1vw',
              paddingLeft: '2vw',
              paddingRight: '2vw',
              paddingTop: '1vh',
              paddingBottom: '1vh',
              borderRadius: '0.8vw',
              fontSize: '1.1vw',
              fontWeight: '500'
            }}
          >
            <svg style={{ width: '1.3vw', height: '1.3vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Экспорт CSV
          </button>
        </div>
      </div>

      {/* Requests Table - Desktop */}
      {isDesktop ? (
        <div className="bg-white shadow-sm border border-gray-200 overflow-hidden" style={{ borderRadius: '1.2vw' }}>
          <div className="overflow-x-auto">
            <table className="w-full" style={{ minWidth: '50vw' }}>
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>
                    Номер
                  </th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>
                    Клиент
                  </th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>
                    Устройство
                  </th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>
                    Проблема
                  </th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>
                    Приоритет
                  </th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>
                    Статус
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    onClick={() => onViewRequest(request)}
                    className="hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                  >
                    <td style={{ 
                      paddingLeft: '1.5vw',
                      paddingRight: '1.5vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh'
                    }}>
                      <span className="text-gray-900 font-semibold" style={{ fontSize: '1.1vw' }}>
                        №{request.id}
                      </span>
                    </td>
                    <td style={{ 
                      paddingLeft: '1.5vw',
                      paddingRight: '1.5vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh'
                    }}>
                      <div className="text-gray-900 font-medium" style={{ fontSize: '1.1vw' }}>
                        {request.clientName}
                      </div>
                      <div className="text-gray-500" style={{ fontSize: '0.9vw', marginTop: '0.3vh' }}>
                        {request.clientPhone}
                      </div>
                    </td>
                    <td style={{ 
                      paddingLeft: '1.5vw',
                      paddingRight: '1.5vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh'
                    }}>
                      <div className="text-gray-900 font-medium" style={{ fontSize: '1.1vw' }}>
                        {request.deviceType}
                      </div>
                      <div className="text-gray-500" style={{ fontSize: '0.9vw', marginTop: '0.3vh' }}>
                        {request.deviceModel}
                      </div>
                    </td>
                    <td className="text-gray-700 truncate" style={{ 
                      paddingLeft: '1.5vw',
                      paddingRight: '1.5vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh',
                      fontSize: '1.1vw',
                      maxWidth: '20vw'
                    }}>
                      {request.problem}
                    </td>
                    <td style={{ 
                      paddingLeft: '1.5vw',
                      paddingRight: '1.5vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh'
                    }}>
                      <PriorityBadge priority={request.priority} />
                    </td>
                    <td style={{ 
                      paddingLeft: '1.5vw',
                      paddingRight: '1.5vw',
                      paddingTop: '1.2vh',
                      paddingBottom: '1.2vh'
                    }}>
                      <StatusBadge status={request.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Requests Cards - Mobile */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
          {filteredRequests.map((request) => (
            <div
              key={request.id}
              onClick={() => onViewRequest(request)}
              className="bg-white shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-300 cursor-pointer transition-all duration-200 active:scale-[0.98]"
              style={{ borderRadius: '1.2vw', padding: '2vw' }}
            >
              <div className="flex items-start justify-between" style={{ marginBottom: '2vh' }}>
                <div className="flex-1">
                  <div className="flex items-center" style={{ gap: '1vw', marginBottom: '0.8vh' }}>
                    <span className="font-semibold text-gray-900" style={{ fontSize: '1.3vw' }}>№{request.id}</span>
                    <StatusBadge status={request.status} />
                  </div>
                  <div className="text-gray-500" style={{ fontSize: '1vw' }}>{request.createdAt.toLocaleDateString('ru-RU')}</div>
                </div>
                <PriorityBadge priority={request.priority} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
                <div>
                  <div className="text-gray-500" style={{ fontSize: '0.9vw', marginBottom: '0.5vh' }}>Клиент</div>
                  <div className="font-medium text-gray-900" style={{ fontSize: '1.2vw' }}>{request.clientName}</div>
                  <div className="text-gray-500" style={{ fontSize: '1vw' }}>{request.clientPhone}</div>
                </div>
                <div>
                  <div className="text-gray-500" style={{ fontSize: '0.9vw', marginBottom: '0.5vh' }}>Устройство</div>
                  <div className="font-medium text-gray-900" style={{ fontSize: '1.2vw' }}>{request.deviceType} {request.deviceModel}</div>
                </div>
                <div>
                  <div className="text-gray-500" style={{ fontSize: '0.9vw', marginBottom: '0.5vh' }}>Проблема</div>
                  <div className="text-gray-700 line-clamp-2" style={{ fontSize: '1.2vw' }}>{request.problem}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredRequests.length === 0 && (
        <div className="text-center bg-white shadow-sm border border-gray-200" style={{ 
          padding: '5vh 3vw',
          borderRadius: '1.2vw'
        }}>
          <svg className="mx-auto text-gray-400" style={{ width: '4vw', height: '4vw', marginBottom: '2vh' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <p className="font-medium text-gray-500" style={{ fontSize: '1.2vw' }}>
            Заявки не найдены
          </p>
        </div>
      )}
    </div>
  );
}