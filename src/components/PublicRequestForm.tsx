import { useState } from 'react';
import { requestsApi } from '../utils/api';

interface PublicRequestFormProps {
  onNavigate?: (page: string) => void;
}

export default function PublicRequestForm({ onNavigate }: PublicRequestFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    deviceType: '',
    deviceModel: '',
    serialNumber: '',
    problem: '',
    urgency: 'medium'
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await requestsApi.create({
        clientName: formData.name,
        clientPhone: formData.phone,
        clientEmail: formData.email,
        deviceType: formData.deviceType,
        deviceModel: formData.deviceModel,
        serialNumber: formData.serialNumber,
        description: formData.problem,
        priority: formData.urgency,
      });
      
      console.log('Request created successfully:', response);
      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting request:', err);
      setError('Произошла ошибка при отправке заявки. Поп��обуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header with Back Button */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="flex justify-between items-center h-20">
            <button
              onClick={() => onNavigate?.('landing')}
              className="flex items-center gap-3 text-gray-700 hover:text-purple-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-lg font-semibold">Вернуться на главную</span>
            </button>
            
            <div className="flex items-center" style={{ gap: '1.5vw' }}>
              <div className="bg-gradient-to-br from-[#a020f0] to-[#1e5afc] shadow-lg flex items-center justify-center" style={{ 
                width: '3.5vw',
                height: '3.5vw',
                borderRadius: '0.9vw'
              }}>
                <span className="text-white font-bold" style={{ fontSize: '1.8vw' }}>О</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900" style={{ fontSize: '1.5vw' }}>Озон Калининград</h1>
                <p className="text-gray-500" style={{ fontSize: '1.1vw' }}>Ремонт техники</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-12 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-100 rounded-full mb-6">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 2v12m4-4l-4 4-4-4" />
              </svg>
              <span className="text-base text-purple-700 font-medium">Онлайн заявка</span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Оставить заявку на ремонт</h1>
            <p className="text-xl text-gray-600">Заполните форму, и мы свяжемся с вами в течение 15 минут</p>
          </div>

          {submitted && (
            <div className="mb-8 p-6 bg-green-50 border-2 border-green-200 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Заявка успешно отправлена!</h3>
                  <p className="text-base text-gray-600">Мы свяжемся с вами в ближайшее время</p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-10">
            <div className="space-y-6">
              {/* Personal Info */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Контактная информация</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">
                      ФИО <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                      placeholder="Иванов Иван Иванович"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">
                      Телефон <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                    placeholder="example@email.com"
                  />
                </div>
              </div>

              {/* Device Info */}
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Информация об устройстве</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">
                      Тип устройства <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.deviceType}
                      onChange={(e) => setFormData({...formData, deviceType: e.target.value})}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                    >
                      <option value="">Выберите тип</option>
                      <option value="Ноутбук">Ноутбук</option>
                      <option value="Смартфон">Смартфон</option>
                      <option value="Планшет">Планшет</option>
                      <option value="Компьютер">Компьютер</option>
                      <option value="Принтер">Принтер</option>
                      <option value="Монитор">Монитор</option>
                      <option value="Другое">Другое</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">
                      Модель устройства <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.deviceModel}
                      onChange={(e) => setFormData({...formData, deviceModel: e.target.value})}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                      placeholder="MacBook Pro 14"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Серийный номер
                  </label>
                  <input
                    type="text"
                    value={formData.serialNumber}
                    onChange={(e) => setFormData({...formData, serialNumber: e.target.value})}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                    placeholder="1234567890"
                  />
                </div>
              </div>

              {/* Problem Description */}
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Описание проблемы</h3>
                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Опишите неисправность <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.problem}
                    onChange={(e) => setFormData({...formData, problem: e.target.value})}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                    placeholder="Опишите подробно, что случилось с устройством..."
                  />
                </div>

                <div className="mt-6">
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    Срочность ремонта
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.urgency === 'low' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="urgency"
                        value="low"
                        checked={formData.urgency === 'low'}
                        onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                        className="w-5 h-5"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">Не срочно</p>
                        <p className="text-sm text-gray-600">3-5 дней</p>
                      </div>
                    </label>
                    <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.urgency === 'medium' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="urgency"
                        value="medium"
                        checked={formData.urgency === 'medium'}
                        onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                        className="w-5 h-5"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">Обычно</p>
                        <p className="text-sm text-gray-600">1-2 дня</p>
                      </div>
                    </label>
                    <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      formData.urgency === 'high' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="urgency"
                        value="high"
                        checked={formData.urgency === 'high'}
                        onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                        className="w-5 h-5"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">Срочно</p>
                        <p className="text-sm text-gray-600">24 часа</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full px-10 py-5 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all"
                >
                  {loading ? 'Отправка...' : 'Отправить заявку'}
                </button>
                {error && (
                  <p className="text-sm text-red-500 text-center mt-4">
                    {error}
                  </p>
                )}
                <p className="text-sm text-gray-500 text-center mt-4">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
                </p>
              </div>
            </div>
          </form>

          {/* Additional Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Быстрый ответ</h4>
              <p className="text-base text-gray-600">Свяжемся с вами в течение 15 минут</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Бесплатная диагностика</h4>
              <p className="text-base text-gray-600">Определим проблему за 30 минут</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Гарантия 12 месяцев</h4>
              <p className="text-base text-gray-600">На все виды выполненных работ</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}