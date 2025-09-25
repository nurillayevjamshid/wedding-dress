
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { useAdminContext } from '../contexts/AdminContext';
import { Product, TeamMember, Testimonial } from '../types';
import Modal from '../components/Modal';

// ProductCard Component - defined outside HomePage to prevent re-creation on re-render
interface ProductCardProps {
  product: Product;
  language: 'uz' | 'ru';
}
const ProductCard: React.FC<ProductCardProps> = ({ product, language }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { width, left } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const percentage = x / width;
    const newIndex = Math.min(
      product.images.length - 1,
      Math.floor(percentage * product.images.length)
    );
    setCurrentImage(newIndex);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white">
      <div onMouseMove={handleMouseMove} onMouseLeave={() => setCurrentImage(0)} className="relative h-96">
        {product.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={product.name[language]}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-stone-800 truncate">{product.name[language]}</h3>
        <p className="text-stone-600 mt-1">{product.price}</p>
      </div>
    </Link>
  );
};


// TeamMemberCard Component
interface TeamMemberCardProps {
  member: TeamMember;
  onClick: () => void;
  t: (key: keyof typeof import('../i18n/locales').translations['uz']) => string;
}
const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, onClick, t }) => (
    <div onClick={onClick} className="text-center cursor-pointer group bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 w-64 flex-shrink-0">
        <img src={member.imageUrl} alt={member.name} className="w-full h-72 object-cover object-top" />
        <div className="p-4">
            <h4 className="text-xl font-semibold">{member.name}</h4>
            <p className="text-stone-500 mt-1">{member.experience} {t('yearsExperience')}</p>
        </div>
    </div>
);


// TestimonialCard Component
interface TestimonialCardProps {
  testimonial: Testimonial;
  language: 'uz' | 'ru';
}
const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, language }) => {
    const [likes, setLikes] = useState(testimonial.likes);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-stone-300">
            <p className="text-stone-600 italic">"{testimonial.text[language]}"</p>
            <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-stone-800">- {testimonial.author}</p>
                <button onClick={() => setLikes(l => l + 1)} className="flex items-center space-x-1 text-stone-500 hover:text-red-500 transition-colors">
                    <span>❤️</span>
                    <span>{likes}</span>
                </button>
            </div>
        </div>
    );
};

// Main HomePage Component
const HomePage: React.FC = () => {
  const { siteMode, language, t } = useAppContext();
  const { products, teamMembers, testimonials } = useAdminContext();
  const [visibleProducts, setVisibleProducts] = useState(8);
  const [selectedTeamMember, setSelectedTeamMember] = useState<TeamMember | null>(null);
  const [teamCarouselIndex, setTeamCarouselIndex] = useState(0);


  const currentProducts = products.filter(p => p.type === (siteMode === 'dresses' ? 'dress' : 'suit'));
  const currentTeam = teamMembers.filter(m => m.role === (siteMode === 'dresses' ? 'stylist' : 'tailor'));
  const teamToShow = 4;
  
  const nextTeamMember = () => {
    if (currentTeam.length <= teamToShow) return;
    setTeamCarouselIndex(prev => (prev + 1) % (currentTeam.length - teamToShow + 1));
  }
  const prevTeamMember = () => {
    if (currentTeam.length <= teamToShow) return;
    setTeamCarouselIndex(prev => (prev - 1 + (currentTeam.length - teamToShow + 1)) % (currentTeam.length - teamToShow + 1));
  }
  

  return (
    <div>
      {/* Video Hero Section */}
      <div className="h-[60vh] bg-stone-200 relative overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2">
           <source src="https://assets.mixkit.co/videos/preview/mixkit-beautiful-bride-in-her-wedding-dress-5059-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white text-center drop-shadow-lg">{t(siteMode === 'dresses' ? 'weddingDresses' : 'mensSuits')}</h1>
        </div>
      </div>
      
      {/* Product Showcase Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">{t('collection')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentProducts.slice(0, visibleProducts).map(product => (
                <ProductCard key={product.id} product={product} language={language} />
            ))}
        </div>
        {visibleProducts < currentProducts.length && (
            <div className="text-center mt-12">
                <button onClick={() => setVisibleProducts(v => v + 4)} className="bg-stone-800 text-white px-8 py-3 rounded-lg hover:bg-stone-700 transition-colors duration-300 font-semibold">
                    {t('seeMore')}
                </button>
            </div>
        )}
      </section>

      {/* Testimonials Section */}
      <section className="bg-stone-100 py-16">
        <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12">{t('customerReviews')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map(testimonial => (
                    <TestimonialCard key={testimonial.id} testimonial={testimonial} language={language} />
                ))}
            </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">{t('ourTeam')}</h2>
        <div className="relative flex items-center justify-center">
          {currentTeam.length > teamToShow && (
             <button onClick={prevTeamMember} className="absolute left-0 -translate-x-full bg-white rounded-full p-3 shadow-md z-10 hover:bg-stone-100 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
             </button>
          )}
           <div className="flex space-x-8 overflow-hidden w-full justify-center items-stretch">
                {currentTeam.slice(teamCarouselIndex, teamCarouselIndex + teamToShow).map(member => (
                    <TeamMemberCard key={member.id} member={member} onClick={() => setSelectedTeamMember(member)} t={t} />
                ))}
           </div>
           {currentTeam.length > teamToShow && (
                <button onClick={nextTeamMember} className="absolute right-0 translate-x-full bg-white rounded-full p-3 shadow-md z-10 hover:bg-stone-100 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
           )}
        </div>
      </section>
      
      {/* Team Member Modal */}
      <Modal isOpen={!!selectedTeamMember} onClose={() => setSelectedTeamMember(null)} title={selectedTeamMember?.name || ''}>
        {selectedTeamMember && (
            <div className="text-center">
                <img src={selectedTeamMember.imageUrl} alt={selectedTeamMember.name} className="w-48 h-48 mx-auto rounded-full object-cover shadow-lg mb-4" />
                <p className="text-xl font-semibold text-stone-700">{selectedTeamMember.experience} {t('yearsExperience')}</p>
                <p className="mt-4 text-stone-600">{selectedTeamMember.bio[language]}</p>
            </div>
        )}
      </Modal>

    </div>
  );
};

export default HomePage;
