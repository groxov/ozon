import { useState } from 'react';
import { authApi } from '../utils/api';

interface LoginRegisterPageProps {
  onLogin: (userType: 'admin' | 'user', userName: string) => void;
}

export default function LoginRegisterPage({ onLogin }: LoginRegisterPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    confirmPassword: '',
    username: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        // Логика входа через API
        const username = formData.email || formData.username;
        if (!username || !formData.password) {
          setError('Заполните все поля');
          setLoading(false);
          return;
        }

        const response = await authApi.login(username, formData.password);
        
        if (response.success && response.data) {
          // Сохраняем токен
          localStorage.setItem('auth_token', response.data.token);
          const userType = response.data.user.user_type === 'admin' ? 'admin' : 'user';
          const userName = response.data.user.name || response.data.user.username;
          onLogin(userType, userName);
        } else {
          setError(response.error || 'Неверный логин или пароль');
        }
      } else {
        // Логика регистрации
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
          setError('Заполните все обязательные поля');
          setLoading(false);
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Пароли не совпадают');
          setLoading(false);
          return;
        }
        if (formData.password.length < 6) {
          setError('Пароль должен быть не менее 6 символов');
          setLoading(false);
          return;
        }

        // Генерируем username из email, если не указан
        const username = formData.username || formData.email.split('@')[0];
        
        const response = await authApi.register(username, formData.email, formData.password, formData.name);
        
        if (response.success && response.data) {
          // Сохраняем токен
          localStorage.setItem('auth_token', response.data.token);
          const userType = response.data.user.user_type === 'admin' ? 'admin' : 'user';
          const userName = response.data.user.name || response.data.user.username;
          onLogin(userType, userName);
        } else {
          setError(response.error || 'Ошибка регистрации');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Произошла ошибка. Проверьте подключение к серверу.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#a020f0] via-[#8b2fc9] to-[#1e5afc] flex items-center justify-center p-6">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-white rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-4xl font-bold bg-gradient-to-r from-[#a020f0] to-[#1e5afc] bg-clip-text text-transparent">О</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Озон Калининград</h1>
          <p className="text-lg text-white/80">Система управления ремонтом</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 p-1 bg-gray-100 rounded-xl">
            <button
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 px-6 py-3 rounded-lg font-semibold text-base transition-all ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Вход
            </button>
            <button
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex-1 px-6 py-3 rounded-lg font-semibold text-base transition-all ${
                mode === 'register'
                  ? 'bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Регистрация
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
              <p className="text-base text-red-700">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-base font-semibold text-gray-700 mb-2">
                    ФИО <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                    placeholder="Иванов Иван Иванович"
                  />
                </div>
                <div>
                  <label className="block text-base font-semibold text-gray-700 mb-2">
                    Логин (опционально)
                  </label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                    placeholder="Будет создан из email, если не указан"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">
                {mode === 'login' ? 'Логин или Email' : 'Email'} <span className="text-red-500">*</span>
              </label>
              <input
                type={mode === 'login' ? 'text' : 'email'}
                value={mode === 'login' ? (formData.email || formData.username) : formData.email}
                onChange={(e) => {
                  if (mode === 'login') {
                    setFormData({...formData, email: e.target.value, username: e.target.value});
                  } else {
                    setFormData({...formData, email: e.target.value});
                  }
                }}
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                placeholder={mode === 'login' ? 'admin или admin@ozon.ru' : 'example@email.com'}
              />
            </div>

            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">
                Пароль <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                placeholder="••••••••"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-base font-semibold text-gray-700 mb-2">
                  Подтвердите пароль <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-base"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-4 bg-gradient-to-r from-[#a020f0] to-[#1e5afc] text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Загрузка...' : (mode === 'login' ? 'Войти' : 'Зарегистрироваться')}
            </button>
          </form>

          {/* Demo Credentials */}
          {mode === 'login' && (
            <div className="mt-8 p-5 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border-2 border-purple-100">
              <p className="text-sm font-semibold text-gray-700 mb-3">Демо доступ:</p>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Администратор:</strong></p>
                <p className="pl-3">Логин: admin</p>
                <p className="pl-3">Пароль: admin123</p>
                <p className="mt-3 text-xs text-gray-500">Или используйте email: admin@ozon.ru</p>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Регистрируясь, вы соглашаетесь с{' '}
                <a href="#" className="text-purple-600 font-semibold hover:underline">
                  политикой конфиденциальности
                </a>
              </p>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-base text-white/80">
            Нужна помощь? Свяжитесь с нами:{' '}
            <a href="tel:+74012555000" className="font-semibold text-white hover:underline">
              +7 (4012) 555-000
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
