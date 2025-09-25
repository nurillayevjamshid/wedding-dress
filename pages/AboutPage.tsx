
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';

const AboutPage: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-stone-800">{t('aboutUs')}</h1>
          <p className="mt-4 text-xl text-stone-600">Your dream, our passion.</p>
        </div>
        
        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://picsum.photos/id/1060/800/600" alt="Our Salon" className="rounded-lg shadow-xl"/>
          </div>
          <div className="text-lg text-stone-700 space-y-4">
            <p>
              <strong>Menga Salon</strong> ga xush kelibsiz! Biz sizning hayotingizdagi eng muhim kunni unutilmas qilishga yordam beramiz. 
              Bizning salonimizda eng so'nggi urfdagi, nafis va betakror kelin liboslari va kuyov kostyumlarini topishingiz mumkin.
            </p>
            <p>
              Bizning professional stilistlar jamoamiz sizning orzuyingizdagi obrazni yaratishda yaqindan yordam beradi. 
              Har bir mijoz biz uchun qadrli va biz sizning didingiz va xohishlaringizni inobatga olgan holda eng yaxshi tanlovni taklif qilamiz.
            </p>
            <p>
              Biz faqat yuqori sifatli matolar va bezaklar bilan ishlaymiz. Bizning maqsadimiz - sizning go'zalligingizni ochib berish va o'zingizni malikadek his qilishingizga yordam berish.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
