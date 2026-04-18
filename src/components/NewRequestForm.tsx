import { useState } from 'react';
import { requestsApi } from '../utils/api';

export default function NewRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState('');
  const [formData, setFormData] = useState({
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    deviceType: '',
    deviceModel: '',
    serialNumber: '',
    problem: '',
    priority: 'medium',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await requestsApi.create({
        clientName: formData.clientName,
        clientPhone: formData.clientPhone,
        clientEmail: formData.clientEmail,
        deviceType: formData.deviceType,
        deviceModel: formData.deviceModel,
        serialNumber: formData.serialNumber,
        description: formData.problem,
        priority: formData.priority as any,
      });
      
      if (response.success && response.data) {
        setRequestId(response.data.id);
        setSubmitted(true);
        // Очищаем форму через 5 секунд
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            clientName: '',
            clientPhone: '',
            clientEmail: '',
            deviceType: '',
            deviceModel: '',
            serialNumber: '',
            problem: '',
            priority: 'medium',
          });
          setRequestId('');
        }, 5000);
      } else {
        setError(response.error || 'Ошибка при создании заявки');
      }
    } catch (err: any) {
      setError(err.message || 'Произошла ошибка. Проверьте подключение к серверу.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="bg-white shadow-sm border border-gray-200" style={{ borderRadius: '1.2vw', padding: '3vw' }}>
        <div className="text-center">
          <div className="bg-green-100 rounded-full flex items-center justify-center mx-auto" style={{ 
            width: '6vw', 
            height: '6vw', 
            marginBottom: '2vh' 
          }}>
            <svg className="text-green-600" style={{ width: '3vw', height: '3vw' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-gray-900 font-bold" style={{ fontSize: '2vw', marginBottom: '1vh' }}>Заявка успешно создана!</h3>
          <p className="text-gray-600" style={{ fontSize: '1.3vw' }}>Заявке присвоен номер #{requestId}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm border border-gray-200" style={{ borderRadius: '1.2vw' }}>
      <div className="border-b border-gray-200" style={{ padding: '2vw' }}>
        <h2 className="text-gray-900 font-bold" style={{ fontSize: '2vw' }}>Новая заявка на ремонт</h2>
        <p className="text-gray-500" style={{ fontSize: '1.2vw', marginTop: '0.8vh' }}>Заполните форму для создания новой заявки</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200" style={{ 
          marginLeft: '2vw',
          marginRight: '2vw',
          marginTop: '2vh',
          padding: '1.5vw',
          borderRadius: '0.8vw'
        }}>
          <p className="text-red-700" style={{ fontSize: '1.1vw' }}>{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ padding: '2vw', display: 'flex', flexDirection: 'column', gap: '2.5vh' }}>
        {/* Client Information */}
        <div>
          <h3 className="text-gray-900 font-semibold" style={{ fontSize: '1.5vw', marginBottom: '1.5vh' }}>Информация о клиенте</h3>
          <div className="grid" style={{ 
            gridTemplateColumns: 'repeat(auto-fit, minmax(45vw, 1fr))',
            gap: '1.5vw'
          }}>
            <div>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                ФИО клиента <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                required
                placeholder="Иванов Иван Иванович"
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
            </div>

            <div>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Телефон <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="clientPhone"
                value={formData.clientPhone}
                onChange={handleChange}
                required
                placeholder="+7 (900) 123-45-67"
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="clientEmail"
                value={formData.clientEmail}
                onChange={handleChange}
                required
                placeholder="example@mail.ru"
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
            </div>
          </div>
        </div>

        {/* Device Information */}
        <div className="border-t border-gray-200" style={{ paddingTop: '2.5vh' }}>
          <h3 className="text-gray-900 font-semibold" style={{ fontSize: '1.5vw', marginBottom: '1.5vh' }}>Информация об устройстве</h3>
          <div className="grid" style={{ 
            gridTemplateColumns: 'repeat(auto-fit, minmax(45vw, 1fr))',
            gap: '1.5vw'
          }}>
            <div>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Тип устройства <span className="text-red-500">*</span>
              </label>
              <select
                name="deviceType"
                value={formData.deviceType}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              >
                <option value="">Выберите тип</option>
                <option value="Ноутбук">Ноутбук</option>
                <option value="Компьютер">Компьютер</option>
                <option value="Смартфон">Смартфон</option>
                <option value="Планшет">Планшет</option>
                <option value="Принтер">Принтер</option>
                <option value="Монитор">Монитор</option>
                <option value="Другое">Другое</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Модель <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="deviceModel"
                value={formData.deviceModel}
                onChange={handleChange}
                required
                placeholder="MacBook Pro 14"
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Серийный номер
              </label>
              <input
                type="text"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleChange}
                placeholder="SN123456789"
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
            </div>
          </div>
        </div>

        {/* Problem Description */}
        <div className="border-t border-gray-200" style={{ paddingTop: '2.5vh' }}>
          <h3 className="text-gray-900 font-semibold" style={{ fontSize: '1.5vw', marginBottom: '1.5vh' }}>Описание проблемы</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
            <div>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Описание неисправности <span className="text-red-500">*</span>
              </label>
              <textarea
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Подробно опишите проблему с устройством..."
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              />
            </div>

            <div>
              <label className="block text-gray-700" style={{ fontSize: '1.1vw', marginBottom: '0.8vh' }}>
                Приоритет <span className="text-red-500">*</span>
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{ 
                  paddingLeft: '1.5vw',
                  paddingRight: '1.5vw',
                  paddingTop: '1.2vh',
                  paddingBottom: '1.2vh',
                  borderRadius: '0.8vw',
                  fontSize: '1.1vw'
                }}
              >
                <option value="low">Низкий</option>
                <option value="medium">Средний</option>
                <option value="high">Высокий</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="border-t border-gray-200 flex" style={{ 
          paddingTop: '2.5vh',
          gap: '1.5vw'
        }}>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              paddingLeft: '3vw',
              paddingRight: '3vw',
              paddingTop: '1.5vh',
              paddingBottom: '1.5vh',
              borderRadius: '0.8vw',
              fontSize: '1.2vw'
            }}
          >
            {loading ? 'Создание...' : 'Создать заявку'}
          </button>
          <button
            type="button"
            onClick={() => setFormData({
              clientName: '',
              clientPhone: '',
              clientEmail: '',
              deviceType: '',
              deviceModel: '',
              serialNumber: '',
              problem: '',
              priority: 'medium',
            })}
            className="bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
            style={{ 
              paddingLeft: '3vw',
              paddingRight: '3vw',
              paddingTop: '1.5vh',
              paddingBottom: '1.5vh',
              borderRadius: '0.8vw',
              fontSize: '1.2vw'
            }}
          >
            Очистить форму
          </button>
        </div>
      </form>
    </div>
  );
}
