
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';

const ContactPage: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-center text-stone-800 mb-12">{t('contactUs')}</h1>
      <div className="grid md:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-semibold mb-6">{t('contactFormTitle')}</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700">{t('yourName')}</label>
              <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-stone-500 focus:border-stone-500"/>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-stone-700">{t('yourPhone')}</label>
              <input type="tel" id="phone" className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-stone-500 focus:border-stone-500"/>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700">{t('yourMessage')}</label>
              <textarea id="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-stone-500 focus:border-stone-500"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-stone-800 text-white py-3 px-4 rounded-lg hover:bg-stone-700 font-semibold transition-colors">
                {t('sendMessage')}
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold text-stone-800">{t('ourAddress')}</h3>
            <p className="mt-2 text-lg text-stone-600">123 Wedding Street, Tashkent, Uzbekistan</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-stone-800">{t('callUs')}</h3>
            <p className="mt-2 text-lg text-stone-600">+998 71 234 56 78</p>
            <p className="text-lg text-stone-600">+998 90 123 45 67</p>
          </div>
          <div className="h-64 rounded-lg overflow-hidden shadow-lg">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.877685834423!2d69.2797336153949!3d41.31108127927117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b059d9a4b3f%3A0x1d4a3b8e7e1f4a9b!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1622546419777!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Tashkent Map">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
