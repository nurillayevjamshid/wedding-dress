
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminContext } from '../contexts/AdminContext';
import { useAppContext } from '../hooks/useAppContext';
import { ROUTES } from '../constants';

const AdminLoginPage: React.FC = () => {
  const [username, setUsername] = useState('nju'); // Pre-fill username
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAdminContext();
  const { t } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'nju' && login(password)) {
      navigate(ROUTES.ADMIN_DASHBOARD);
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-stone-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center">{t('adminLogin')}</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('username')}</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-stone-500 focus:border-stone-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('password')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-stone-500 focus:border-stone-500"
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div>
            <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-stone-800 rounded-md hover:bg-stone-700">
              {t('login')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;
