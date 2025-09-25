
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { useAdminContext } from '../contexts/AdminContext';
import { Product } from '../types';

// Reusable ProductCard for this page as well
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


const CollectionPage: React.FC = () => {
    const { siteMode, language, t } = useAppContext();
    const { products } = useAdminContext();

    const currentProducts = products.filter(p => p.type === (siteMode === 'dresses' ? 'dress' : 'suit'));

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold text-center mb-12">{t('collection')}</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {currentProducts.map(product => (
                    <ProductCard key={product.id} product={product} language={language} />
                ))}
            </div>
        </div>
    );
};

export default CollectionPage;
