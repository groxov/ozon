import React from 'react';
import { RepairRequest } from '../types';
import { useRequests } from '../hooks/useRequests';
import { StatCard } from './common/StatCard';
import { StatusBadge } from './common/StatusBadge';
import { STATUS_GRADIENT_COLORS } from '../constants';

interface DashboardProps {
  onViewRequest: (request: RepairRequest) => void;
}

export default function Dashboard({ onViewRequest }: DashboardProps) {
  const { requests } = useRequests();

  const totalRequests = requests.length;
  const newRequests = requests.filter(r => r.status === 'new').length;
  const inProgress = requests.filter(r => r.status === 'in_progress').length;
  const completed = requests.filter(r => r.status === 'completed').length;

  const waitingParts = requests.filter(r => r.status === 'waiting_parts').length;
  const cancelled = requests.filter(r => r.status === 'cancelled').length;

  const statusData = [
    { name: 'Новые', value: newRequests, status: 'new' as const, percent: totalRequests > 0 ? (newRequests / totalRequests) * 100 : 0 },
    { name: 'В работе', value: inProgress, status: 'in_progress' as const, percent: totalRequests > 0 ? (inProgress / totalRequests) * 100 : 0 },
    { name: 'Ожидание', value: waitingParts, status: 'waiting_parts' as const, percent: totalRequests > 0 ? (waitingParts / totalRequests) * 100 : 0 },
    { name: 'Выполнено', value: completed, status: 'completed' as const, percent: totalRequests > 0 ? (completed / totalRequests) * 100 : 0 },
    { name: 'Отменено', value: cancelled, status: 'cancelled' as const, percent: totalRequests > 0 ? (cancelled / totalRequests) * 100 : 0 },
  ];

  const deviceData = requests.reduce((acc, req) => {
    const existing = acc.find(item => item.name === req.deviceType);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: req.deviceType, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const maxDeviceCount = Math.max(...deviceData.map(d => d.value));

  const recentRequests = [...requests]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 5);

  return (
    <div className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '3vh' }}>
      {/* Header */}
      <div className="animate-slideDown">
        <h1 className="font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent" style={{ fontSize: '3.5vw', lineHeight: '1.2' }}>
          Дашборд
        </h1>
        <p className="text-gray-600" style={{ fontSize: '1.2vw', marginTop: '1vh' }}>
          Обзор ключевых показателей системы
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid" style={{ 
        gridTemplateColumns: 'repeat(auto-fit, minmax(20vw, 1fr))',
        gap: '2vw'
      }}>
        <StatCard
          title="Всего заявок"
          value={totalRequests}
          icon={
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
        />
        <StatCard
          title="Новые"
          value={newRequests}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
          icon={
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />
        <StatCard
          title="В работе"
          value={inProgress}
          iconBgColor="bg-amber-100"
          iconColor="text-amber-600"
          icon={
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Выполнено"
          value={completed}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
          icon={
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Charts */}
      <div className="grid" style={{ 
        gridTemplateColumns: 'repeat(auto-fit, minmax(45vw, 1fr))',
        gap: '2vw'
      }}>
        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100" style={{ borderRadius: '1.2vw', padding: '2vw' }}>
          <h3 className="font-bold text-gray-900" style={{ fontSize: '1.8vw', marginBottom: '2vh' }}>Распределение по статусам</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
            {statusData.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between" style={{ fontSize: '1.2vw', marginBottom: '0.8vh' }}>
                  <span className="text-gray-700">{item.name}</span>
                  <span className="font-semibold text-gray-900">{item.value}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full" style={{ height: '0.5vh' }}>
                  <div
                    className={`rounded-full bg-gradient-to-r ${STATUS_GRADIENT_COLORS[item.status]}`}
                    style={{ width: `${item.percent}%`, height: '0.5vh' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100" style={{ borderRadius: '1.2vw', padding: '2vw' }}>
          <h3 className="font-bold text-gray-900" style={{ fontSize: '1.8vw', marginBottom: '2vh' }}>Типы устройств</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
            {deviceData.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between" style={{ fontSize: '1.2vw', marginBottom: '0.8vh' }}>
                  <span className="text-gray-700">{item.name}</span>
                  <span className="font-semibold text-gray-900">{item.value}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full" style={{ height: '0.5vh' }}>
                  <div
                    className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                    style={{ width: `${(item.value / maxDeviceCount) * 100}%`, height: '0.5vh' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100" style={{ borderRadius: '1.2vw' }}>
        <div className="border-b border-gray-100 bg-gray-50" style={{ padding: '2vw' }}>
          <h3 className="font-bold text-gray-900" style={{ fontSize: '1.8vw' }}>Последние заявки</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {recentRequests.length > 0 ? recentRequests.map((request, index) => (
            <div
              key={request.id}
              onClick={() => onViewRequest(request)}
              className="hover:bg-gray-50 cursor-pointer transition-colors duration-200"
              style={{ padding: '1.5vw', animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center justify-between" style={{ gap: '1.5vw' }}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center flex-wrap" style={{ gap: '0.8vw' }}>
                    <span className="font-semibold text-gray-900" style={{ fontSize: '1.2vw' }}>№{request.id}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-700 truncate" style={{ fontSize: '1.2vw' }}>{request.deviceType} {request.deviceModel}</span>
                  </div>
                  <p className="text-gray-500 truncate" style={{ fontSize: '1vw', marginTop: '0.5vh' }}>{request.clientName} • {request.clientPhone}</p>
                </div>
                <div className="flex items-center flex-shrink-0" style={{ gap: '1vw' }}>
                  <StatusBadge status={request.status} />
                  <span className="text-gray-500 whitespace-nowrap" style={{ fontSize: '1vw' }}>
                    {request.createdAt.toLocaleDateString('ru-RU')}
                  </span>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center" style={{ padding: '5vh 3vw' }}>
              <svg className="mx-auto text-gray-400" style={{ width: '4vw', height: '4vw', marginBottom: '2vh' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-500" style={{ fontSize: '1.2vw' }}>Нет заявок</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}