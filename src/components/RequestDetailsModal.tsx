import React from 'react';
import { RepairRequest } from '../types';
import { STATUS_LABELS, STATUS_COLORS, PRIORITY_LABELS, PRIORITY_COLORS } from '../constants';

interface RequestDetailsModalProps {
  request: RepairRequest;
  onClose: () => void;
}

export default function RequestDetailsModal({ request, onClose }: RequestDetailsModalProps) {

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" style={{ padding: '2vw' }}>
      <div className="bg-white shadow-2xl w-full overflow-y-auto" style={{ 
        borderRadius: '1.2vw',
        maxWidth: '80vw',
        maxHeight: '90vh'
      }}>
        {/* Header */}
        <div className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white" style={{ 
          padding: '2vw',
          borderRadius: '1.2vw 1.2vw 0 0'
        }}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="font-bold" style={{ fontSize: '2vw', marginBottom: '0.8vh' }}>Заявка #{request.id}</h2>
              <p className="text-white/90" style={{ fontSize: '1.2vw' }}>
                {new Date(request.createdAt).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </div>
            <button
              onClick={onClose}
              className="hover:bg-white/20 transition-all"
              style={{ padding: '1vw', borderRadius: '0.5vw' }}
            >
              <svg style={{ width: '1.5vw', height: '1.5vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '2vw', display: 'flex', flexDirection: 'column', gap: '2vh' }}>
          {/* Status and Priority */}
          <div className="flex" style={{ gap: '1.5vw' }}>
            <div className="flex-1">
              <p className="font-medium text-gray-500" style={{ fontSize: '1vw', marginBottom: '0.8vh' }}>Статус</p>
              <span className={`inline-flex items-center rounded-lg font-medium ${STATUS_COLORS[request.status]}`} style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '0.6vh',
                paddingBottom: '0.6vh',
                fontSize: '1vw'
              }}>
                {STATUS_LABELS[request.status]}
              </span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-500" style={{ fontSize: '1vw', marginBottom: '0.8vh' }}>Приоритет</p>
              <span className={`inline-flex items-center rounded-lg font-medium ${PRIORITY_COLORS[request.priority]}`} style={{ 
                paddingLeft: '1.2vw',
                paddingRight: '1.2vw',
                paddingTop: '0.6vh',
                paddingBottom: '0.6vh',
                fontSize: '1vw'
              }}>
                {PRIORITY_LABELS[request.priority]}
              </span>
            </div>
          </div>

          {/* Client Info */}
          <div className="bg-gray-50" style={{ borderRadius: '1vw', padding: '2vw' }}>
            <h3 className="font-bold text-gray-900" style={{ fontSize: '1.5vw', marginBottom: '1.5vh' }}>Информация о клиенте</h3>
            <div className="grid" style={{ 
              gridTemplateColumns: 'repeat(auto-fit, minmax(45vw, 1fr))',
              gap: '1.5vw'
            }}>
              <div>
                <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>ФИО</p>
                <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.clientName}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Телефон</p>
                <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.clientPhone}</p>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Email</p>
                <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.clientEmail}</p>
              </div>
            </div>
          </div>

          {/* Device Info */}
          <div className="bg-blue-50" style={{ borderRadius: '1vw', padding: '2vw' }}>
            <h3 className="font-bold text-gray-900" style={{ fontSize: '1.5vw', marginBottom: '1.5vh' }}>Информация об устройстве</h3>
            <div className="grid" style={{ 
              gridTemplateColumns: 'repeat(auto-fit, minmax(45vw, 1fr))',
              gap: '1.5vw'
            }}>
              <div>
                <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Тип устройства</p>
                <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.deviceType}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Модель</p>
                <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.deviceModel}</p>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Серийный номер</p>
                <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.serialNumber}</p>
              </div>
            </div>
          </div>

          {/* Problem Description */}
          <div>
            <h3 className="font-bold text-gray-900" style={{ fontSize: '1.5vw', marginBottom: '1.2vh' }}>Описание проблемы</h3>
            <p className="text-gray-700 leading-relaxed bg-yellow-50" style={{ 
              fontSize: '1.2vw',
              padding: '1.5vw',
              borderRadius: '0.8vw'
            }}>
              {request.problem}
            </p>
          </div>

          {/* Additional Info */}
          {(request.assignedTo || request.estimatedCost || request.notes) && (
            <div className="border-t border-gray-200" style={{ paddingTop: '2vh', display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
              {request.assignedTo && (
                <div>
                  <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Назначен мастер</p>
                  <p className="text-gray-900" style={{ fontSize: '1.2vw', marginTop: '0.5vh' }}>{request.assignedTo}</p>
                </div>
              )}
              {request.estimatedCost && (
                <div>
                  <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Предварительная стоимость</p>
                  <p className="font-bold text-purple-600" style={{ fontSize: '2.5vw', marginTop: '0.8vh' }}>
                    {request.estimatedCost.toLocaleString('ru-RU')} ₽
                  </p>
                </div>
              )}
              {request.notes && (
                <div>
                  <p className="font-medium text-gray-500" style={{ fontSize: '1vw' }}>Примечания</p>
                  <p className="text-gray-700 bg-gray-50" style={{ 
                    fontSize: '1.2vw',
                    marginTop: '0.5vh',
                    padding: '1.5vw',
                    borderRadius: '0.8vw'
                  }}>{request.notes}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 flex justify-end" style={{ 
          padding: '2vw',
          borderRadius: '0 0 1.2vw 1.2vw',
          gap: '1.5vw'
        }}>
          <button
            onClick={onClose}
            className="bg-white border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-all"
            style={{ 
              paddingLeft: '2.5vw',
              paddingRight: '2.5vw',
              paddingTop: '1.2vh',
              paddingBottom: '1.2vh',
              borderRadius: '0.8vw',
              fontSize: '1.2vw'
            }}
          >
            Закрыть
          </button>
          <button className="bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white font-medium hover:shadow-lg transition-all" style={{ 
            paddingLeft: '2.5vw',
            paddingRight: '2.5vw',
            paddingTop: '1.2vh',
            paddingBottom: '1.2vh',
            borderRadius: '0.8vw',
            fontSize: '1.2vw'
          }}>
            Редактировать
          </button>
        </div>
      </div>
    </div>
  );
}
