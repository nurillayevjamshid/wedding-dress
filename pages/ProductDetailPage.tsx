
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { useAdminContext } from '../contexts/AdminContext';
import { Product } from '../types';
import TryOnModal from '../components/TryOnModal';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { language, siteMode, t } = useAppContext();
  const { products } = useAdminContext();
  const [product, setProduct] = useState<Product | null>(null);
  const [mainImage, setMainImage] = useState<string>('');
  const [isTryOnModalOpen, setIsTryOnModalOpen] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.images[0]);
    }
  }, [id, products]);

  if (!product) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-4">
            <img src={mainImage} alt={product.name[language]} className="w-full h-auto object-cover" style={{maxHeight: '75vh'}}/>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.images.map((img, index) => (
              <div 
                key={index} 
                onClick={() => setMainImage(img)} 
                className={`cursor-pointer rounded-md overflow-hidden border-2 ${mainImage === img ? 'border-stone-800' : 'border-transparent'}`}
              >
                <img src={img} alt={`${product.name[language]} view ${index + 1}`} className="w-full h-full object-cover"/>
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="pt-8">
          <h1 className="text-4xl font-bold text-stone-800">{product.name[language]}</h1>
          <p className="text-3xl text-stone-700 my-4">{product.price}</p>
          <p className="text-lg text-stone-600 leading-relaxed">{product.description[language]}</p>
          <button 
            onClick={() => setIsTryOnModalOpen(true)}
            className="mt-8 w-full bg-stone-800 text-white py-4 px-6 rounded-lg text-lg font-semibold hover:bg-stone-700 transition-colors shadow-md"
          >
            {t('tryOn')}
          </button>
        </div>
      </div>
      <TryOnModal 
        isOpen={isTryOnModalOpen} 
        onClose={() => setIsTryOnModalOpen(false)}
        garmentImage={product.images[0]}
        garmentType={siteMode === 'dresses' ? 'wedding dress' : 'men suit'}
      />
    </div>
  );
};

export default ProductDetailPage;
