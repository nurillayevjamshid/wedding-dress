
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';

const Footer: React.FC = () => {
  const { t } = useAppContext();
  const navigate = useNavigate();

  return (
    <footer className="bg-stone-800 text-white mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{t('logo')}</h3>
            <p className="text-stone-400">{t('aboutUs')}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/collection" className="hover:text-stone-300 transition-colors">{t('collection')}</Link></li>
              <li><Link to="/about" className="hover:text-stone-300 transition-colors">{t('aboutUs')}</Link></li>
              <li><Link to="/contact" className="hover:text-stone-300 transition-colors">{t('contactUs')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contactUs')}</h3>
            <p className="text-stone-400">123 Wedding St, Tashkent, Uzbekistan</p>
            <p className="text-stone-400">+998 71 234 56 78</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            {/* Social media icons would go here */}
          </div>
        </div>
        <div className="mt-8 border-t border-stone-700 pt-8 flex justify-between items-center text-stone-500">
          <p>&copy; {new Date().getFullYear()} {t('logo')}. All Rights Reserved.</p>
          <button onClick={() => navigate('/admin-login')} className="w-6 h-6 rounded-full bg-stone-700 text-xs font-mono flex items-center justify-center hover:bg-stone-600">
            R
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
