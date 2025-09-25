
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { ROUTES } from '../constants';

const Header: React.FC = () => {
  const { language, setLanguage, siteMode, toggleSiteMode, t } = useAppContext();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 transition-colors duration-300 ${
      isActive ? 'text-stone-900 font-bold' : 'text-stone-600 hover:text-stone-900'
    }`;

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to={ROUTES.HOME} className="text-2xl font-bold text-stone-800">
          {t('logo')}
        </NavLink>
        <div className="hidden md:flex items-center space-x-6 text-lg">
          <NavLink to={ROUTES.COLLECTION} className={navLinkClass}>
            {t('collection')}
          </NavLink>
          <NavLink to={ROUTES.ABOUT} className={navLinkClass}>
            {t('aboutUs')}
          </NavLink>
          <NavLink to={ROUTES.CONTACT} className={navLinkClass}>
            {t('contactUs')}
          </NavLink>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSiteMode}
            className="px-4 py-2 text-sm font-semibold text-white bg-stone-800 rounded-lg hover:bg-stone-700 transition-colors duration-300 shadow-md"
          >
            {siteMode === 'dresses' ? t('mensSuits') : t('weddingDresses')}
          </button>
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'uz' | 'ru')}
              className="appearance-none bg-transparent border-2 border-stone-300 rounded-md py-1 px-3 focus:outline-none focus:border-stone-500 transition-colors"
            >
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
            </select>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
