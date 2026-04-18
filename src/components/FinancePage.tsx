import React, { useState, useEffect } from 'react';
import { financeApi } from '../utils/api';

interface Transaction {
  id: string;
  date: string;
  type: 'income' | 'expense';
  description: string;
  amount: number;
  request_id?: string | null;
}

export default function FinancePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    profit: 0,
    margin: 0,
    avgCheck: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState('2024-11');

  useEffect(() => {
    loadData();
  }, [selectedMonth]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [startDate, endDate] = getMonthDates(selectedMonth);
      
      const [transactionsRes, statsRes] = await Promise.all([
        financeApi.getTransactions({ startDate, endDate }),
        financeApi.getStats({ startDate, endDate })
      ]);

      if (transactionsRes.success) {
        setTransactions(transactionsRes.data.map((t: any) => ({
          id: t.id,
          date: new Date(t.date).toLocaleDateString('ru-RU'),
          type: t.type,
          description: t.description,
          amount: t.amount,
          request_id: t.request_id
        })));
      }

      if (statsRes.success) {
        setStats(statsRes.data);
      }
    } catch (error) {
      console.error('Ошибка загрузки финансов:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMonthDates = (monthStr: string): [string, string] => {
    const [year, month] = monthStr.split('-');
    const startDate = `${year}-${month}-01T00:00:00.000Z`;
    const lastDay = new Date(parseInt(year), parseInt(month), 0).getDate();
    const endDate = `${year}-${month}-${lastDay}T23:59:59.999Z`;
    return [startDate, endDate];
  };

  const formatMonth = (monthStr: string): string => {
    const [year, month] = monthStr.split('-');
    const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 
                   'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    return `${months[parseInt(month) - 1]} ${year}`;
  };

  const profitMargin = stats.totalIncome > 0 ? ((stats.profit / stats.totalIncome) * 100).toFixed(1) : '0';

  const handleExport = () => {
    const csvContent = [
      ['Дата', 'Описание', 'Тип', 'Сумма', 'Заявка'].join(','),
      ...transactions.map(t => [
        t.date,
        `"${t.description.replace(/"/g, '""')}"`,
        t.type === 'income' ? 'Доход' : 'Расход',
        t.amount,
        t.request_id || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `транзакции_${selectedMonth}.csv`;
    link.click();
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

  return (
    <div className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ gap: '1.5vw' }}>
        <div>
          <h1 className="font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent" style={{ fontSize: '2.5vw', lineHeight: '1.2' }}>
            Финансы
          </h1>
          <p className="text-gray-600" style={{ fontSize: '1.2vw', marginTop: '0.8vh' }}>Доходы и расходы сервисного центра</p>
        </div>
        <div className="flex" style={{ gap: '1.5vw' }}>
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all bg-white"
            style={{ 
              paddingLeft: '1.5vw',
              paddingRight: '1.5vw',
              paddingTop: '1.2vh',
              paddingBottom: '1.2vh',
              borderRadius: '0.8vw',
              fontSize: '1.1vw'
            }}
          >
            <option value="2024-11">Ноябрь 2024</option>
            <option value="2024-10">Октябрь 2024</option>
            <option value="2024-09">Сентябрь 2024</option>
            <option value="2024-08">Август 2024</option>
          </select>
          <button 
            onClick={handleExport}
            className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white shadow-sm hover:shadow-md transition-all flex items-center justify-center active:scale-95"
            style={{ 
              paddingLeft: '2vw',
              paddingRight: '2vw',
              paddingTop: '1.2vh',
              paddingBottom: '1.2vh',
              borderRadius: '0.8vw',
              fontSize: '1.1vw',
              gap: '1vw'
            }}
          >
            <svg style={{ width: '1.3vw', height: '1.3vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Экспорт
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid" style={{ 
        gridTemplateColumns: isDesktop ? 'repeat(4, 1fr)' : (window.innerWidth < 640 ? '1fr' : 'repeat(2, 1fr)'),
        gap: '1.5vw'
      }}>
        <div className="bg-gradient-to-br from-green-500 to-green-600 shadow-md hover:shadow-lg transition-all duration-300 text-white group" style={{ 
          borderRadius: '1.2vw',
          padding: '2vw'
        }}>
          <div className="flex items-center" style={{ gap: '1.5vw', marginBottom: '1.5vh' }}>
            <div className="bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0" style={{ 
              width: '4vw',
              height: '4vw',
              borderRadius: '1vw'
            }}>
              <svg style={{ width: '2vw', height: '2vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
            </div>
            <p className="text-white/80 font-medium" style={{ fontSize: '1vw' }}>Доходы</p>
          </div>
          <p className="font-bold" style={{ fontSize: '2.5vw' }}>{loading ? '...' : stats.totalIncome.toLocaleString('ru-RU')} ₽</p>
          <p className="text-white/70" style={{ fontSize: '0.9vw', marginTop: '0.8vh' }}>{formatMonth(selectedMonth)}</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 shadow-md hover:shadow-lg transition-all duration-300 text-white group" style={{ 
          borderRadius: '1.2vw',
          padding: '2vw'
        }}>
          <div className="flex items-center" style={{ gap: '1.5vw', marginBottom: '1.5vh' }}>
            <div className="bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0" style={{ 
              width: '4vw',
              height: '4vw',
              borderRadius: '1vw'
            }}>
              <svg style={{ width: '2vw', height: '2vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
              </svg>
            </div>
            <p className="text-white/80 font-medium" style={{ fontSize: '1vw' }}>Расходы</p>
          </div>
          <p className="font-bold" style={{ fontSize: '2.5vw' }}>{loading ? '...' : stats.totalExpenses.toLocaleString('ru-RU')} ₽</p>
          <p className="text-white/70" style={{ fontSize: '0.9vw', marginTop: '0.8vh' }}>{formatMonth(selectedMonth)}</p>
        </div>

        <div className="bg-gradient-to-br from-[#a020f0] to-[#1e5afc] shadow-md hover:shadow-lg transition-all duration-300 text-white group" style={{ 
          borderRadius: '1.2vw',
          padding: '2vw'
        }}>
          <div className="flex items-center" style={{ gap: '1.5vw', marginBottom: '1.5vh' }}>
            <div className="bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0" style={{ 
              width: '4vw',
              height: '4vw',
              borderRadius: '1vw'
            }}>
              <svg style={{ width: '2vw', height: '2vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-white/80 font-medium" style={{ fontSize: '1vw' }}>Прибыль</p>
          </div>
          <p className="font-bold" style={{ fontSize: '2.5vw' }}>{loading ? '...' : stats.profit.toLocaleString('ru-RU')} ₽</p>
          <p className="text-white/70" style={{ fontSize: '0.9vw', marginTop: '0.8vh' }}>Маржа {profitMargin}%</p>
        </div>

        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-purple-200 group" style={{ 
          borderRadius: '1.2vw',
          padding: '2vw'
        }}>
          <div className="flex items-center" style={{ gap: '1.5vw', marginBottom: '1.5vh' }}>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0" style={{ 
              width: '4vw',
              height: '4vw',
              borderRadius: '1vw'
            }}>
              <svg className="text-purple-600" style={{ width: '2vw', height: '2vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-gray-600 font-medium" style={{ fontSize: '1vw' }}>Средний чек</p>
          </div>
          <p className="font-bold text-gray-900" style={{ fontSize: '2.5vw' }}>{loading ? '...' : stats.avgCheck.toLocaleString('ru-RU')} ₽</p>
          <p className="text-green-600 font-medium" style={{ fontSize: '0.9vw', marginTop: '0.8vh' }}>Средний чек</p>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white shadow-sm border border-gray-200" style={{ 
        borderRadius: '1.2vw',
        padding: '2vw'
      }}>
        <h3 className="font-bold text-gray-900" style={{ fontSize: '1.5vw', marginBottom: '1.5vh' }}>Динамика за год</h3>
        <div className="bg-gradient-to-b from-gray-50 to-white border border-gray-200 flex items-center justify-center" style={{ 
          height: '25vh',
          borderRadius: '1vw'
        }}>
          <p className="text-gray-500" style={{ fontSize: '1.1vw' }}>График доходов и расходов</p>
        </div>
      </div>

      {/* Transactions - Desktop */}
      {isDesktop ? (
        <div className="bg-white shadow-sm border border-gray-200 overflow-hidden" style={{ borderRadius: '1.2vw' }}>
          <div className="border-b border-gray-200 bg-gray-50" style={{ padding: '2vw' }}>
            <h3 className="font-bold text-gray-900" style={{ fontSize: '1.5vw' }}>Последние транзакции</h3>
          </div>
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
                  }}>Дата</th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>Описание</th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>Заявка</th>
                  <th className="text-left text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>Тип</th>
                  <th className="text-right text-gray-600 uppercase tracking-wider font-semibold" style={{ 
                    paddingLeft: '1.5vw',
                    paddingRight: '1.5vw',
                    paddingTop: '1.5vh',
                    paddingBottom: '1.5vh',
                    fontSize: '0.9vw'
                  }}>Сумма</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-500" style={{ 
                      padding: '3vh 2vw',
                      fontSize: '1.1vw'
                    }}>Загрузка...</td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-500" style={{ 
                      padding: '3vh 2vw',
                      fontSize: '1.1vw'
                    }}>Нет транзакций за выбранный период</td>
                  </tr>
                ) : (
                  transactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                      <td className="text-gray-700" style={{ 
                        paddingLeft: '1.5vw',
                        paddingRight: '1.5vw',
                        paddingTop: '1.2vh',
                        paddingBottom: '1.2vh',
                        fontSize: '1.1vw'
                      }}>{transaction.date}</td>
                      <td style={{ 
                        paddingLeft: '1.5vw',
                        paddingRight: '1.5vw',
                        paddingTop: '1.2vh',
                        paddingBottom: '1.2vh'
                      }}>
                        <p className="font-medium text-gray-900 truncate" style={{ fontSize: '1.1vw' }}>{transaction.description}</p>
                      </td>
                      <td style={{ 
                        paddingLeft: '1.5vw',
                        paddingRight: '1.5vw',
                        paddingTop: '1.2vh',
                        paddingBottom: '1.2vh'
                      }}>
                        {transaction.request_id ? (
                          <span className="text-purple-600 font-medium" style={{ fontSize: '1.1vw' }}>№{transaction.request_id}</span>
                        ) : (
                          <span className="text-gray-500" style={{ fontSize: '1.1vw' }}>—</span>
                        )}
                      </td>
                      <td style={{ 
                        paddingLeft: '1.5vw',
                        paddingRight: '1.5vw',
                        paddingTop: '1.2vh',
                        paddingBottom: '1.2vh'
                      }}>
                        <span className={`rounded-full font-medium ${
                          transaction.type === 'income' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`} style={{ 
                          paddingLeft: '1vw',
                          paddingRight: '1vw',
                          paddingTop: '0.4vh',
                          paddingBottom: '0.4vh',
                          fontSize: '0.9vw'
                        }}>
                          {transaction.type === 'income' ? 'Доход' : 'Расход'}
                        </span>
                      </td>
                      <td className={`text-right font-bold ${
                        transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                      }`} style={{ 
                        paddingLeft: '1.5vw',
                        paddingRight: '1.5vw',
                        paddingTop: '1.2vh',
                        paddingBottom: '1.2vh',
                        fontSize: '1.2vw'
                      }}>
                        {transaction.type === 'income' ? '+' : ''}{transaction.amount.toLocaleString('ru-RU')} ₽
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Transactions - Mobile */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
          {loading ? (
            <div className="bg-white text-center" style={{ 
              borderRadius: '1.2vw',
              padding: '3vh 2vw'
            }}>
              <p className="text-gray-500" style={{ fontSize: '1.2vw' }}>Загрузка...</p>
            </div>
          ) : transactions.length === 0 ? (
            <div className="bg-white text-center" style={{ 
              borderRadius: '1.2vw',
              padding: '3vh 2vw'
            }}>
              <p className="text-gray-500" style={{ fontSize: '1.2vw' }}>Нет транзакций за выбранный период</p>
            </div>
          ) : (
            transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-white shadow-sm border border-gray-200 hover:shadow-md transition-all"
                style={{ 
                  borderRadius: '1.2vw',
                  padding: '2vw'
                }}
              >
                <div className="flex items-start justify-between" style={{ marginBottom: '1.5vh' }}>
                  <div className="flex-1 min-w-0" style={{ paddingRight: '1vw' }}>
                    <div className="flex items-center" style={{ gap: '1vw', marginBottom: '1vh' }}>
                      <span className={`rounded-full font-medium ${
                        transaction.type === 'income' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                      }`} style={{ 
                        paddingLeft: '1vw',
                        paddingRight: '1vw',
                        paddingTop: '0.4vh',
                        paddingBottom: '0.4vh',
                        fontSize: '0.9vw'
                      }}>
                        {transaction.type === 'income' ? 'Доход' : 'Расход'}
                      </span>
                      {transaction.request_id && (
                        <span className="text-purple-600 font-medium" style={{ fontSize: '1vw' }}>№{transaction.request_id}</span>
                      )}
                    </div>
                    <p className="font-medium text-gray-900 truncate" style={{ fontSize: '1.2vw', marginBottom: '0.5vh' }}>{transaction.description}</p>
                    <p className="text-gray-500" style={{ fontSize: '1vw' }}>{transaction.date}</p>
                  </div>
                  <p className={`font-bold flex-shrink-0 ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`} style={{ fontSize: '1.5vw' }}>
                    {transaction.type === 'income' ? '+' : ''}{transaction.amount.toLocaleString('ru-RU')} ₽
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
