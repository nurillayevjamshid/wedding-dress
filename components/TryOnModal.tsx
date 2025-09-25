import React, { useState, useCallback } from 'react';
import Modal from './Modal';
import { useAppContext } from '../hooks/useAppContext';
import { generateVirtualTryOn } from '../services/geminiService';

interface TryOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  garmentImage: string;
  garmentType: 'wedding dress' | 'men suit';
}

const InteractiveImageViewer: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
    const [pan, setPan] = React.useState({ x: 0, y: 0 });
    const [zoom, setZoom] = React.useState(1);
    
    const containerRef = React.useRef<HTMLDivElement>(null);
    const isPanning = React.useRef(false);
    const startPoint = React.useRef({ x: 0, y: 0 });

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        const newZoom = Math.max(0.5, Math.min(3, zoom - e.deltaY * 0.001));
        setZoom(newZoom);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        isPanning.current = true;
        startPoint.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
        if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isPanning.current) return;
        e.preventDefault();
        setPan({
            x: e.clientX - startPoint.current.x,
            y: e.clientY - startPoint.current.y
        });
    };

    const handleMouseUp = () => {
        isPanning.current = false;
        if (containerRef.current) containerRef.current.style.cursor = 'grab';
    };
    
    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 1) {
            isPanning.current = true;
            startPoint.current = { x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y };
        }
    };
    
    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isPanning.current || e.touches.length !== 1) return;
        setPan({
            x: e.touches[0].clientX - startPoint.current.x,
            y: e.touches[0].clientY - startPoint.current.y
        });
    };

    const handleTouchEnd = () => {
        isPanning.current = false;
    };

    return (
        <div 
            ref={containerRef}
            className="w-full h-96 bg-stone-100 rounded-lg overflow-hidden cursor-grab touch-none"
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <img 
                src={imageUrl} 
                alt="Generated try-on" 
                className="w-full h-full object-contain transition-transform duration-100 ease-out"
                style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, pointerEvents: 'none' }}
            />
        </div>
    );
};


const TryOnModal: React.FC<TryOnModalProps> = ({ isOpen, onClose, garmentImage, garmentType }) => {
  const { t } = useAppContext();
  const [userImage, setUserImage] = useState<File | null>(null);
  const [userImagePreview, setUserImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUserImage(file);
      setUserImagePreview(URL.createObjectURL(file));
      setGeneratedImage(null);
      setError(null);
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!userImage) {
      setError("Please upload an image first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    try {
      const result = await generateVirtualTryOn(userImage, garmentImage, garmentType);
      setGeneratedImage(result);
    } catch (err) {
      setError("Failed to generate the image. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [userImage, garmentImage, garmentType]);
  
  const handleStartOver = () => {
    setUserImage(null);
    setUserImagePreview(null);
    setGeneratedImage(null);
    setIsLoading(false);
    setError(null);
  };
  
  const handleCloseAndReset = () => {
    handleStartOver();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleCloseAndReset} title={t('virtualTryOn')}>
      <div className="space-y-4">
        {!generatedImage && !isLoading && (
          <>
            <div className="border-2 border-dashed border-stone-300 rounded-lg p-6 text-center">
              <input type="file" id="user-image-upload" className="hidden" accept="image/*" onChange={handleFileChange} />
              <label htmlFor="user-image-upload" className="cursor-pointer font-semibold text-stone-600 hover:text-stone-800">
                {t('uploadYourPhoto')}
              </label>
              {userImagePreview && <img src={userImagePreview} alt="User preview" className="mt-4 max-h-60 mx-auto rounded-lg" />}
            </div>
            <button
              onClick={handleGenerate}
              disabled={!userImage}
              className="w-full bg-stone-800 text-white py-3 rounded-lg font-semibold transition-colors disabled:bg-stone-400 disabled:cursor-not-allowed hover:bg-stone-700"
            >
              {t('fitToGarment')}
            </button>
          </>
        )}
        {isLoading && (
          <div className="text-center p-8">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-stone-800 mx-auto"></div>
            <p className="mt-4 text-lg font-semibold">{t('generatingPreview')}</p>
          </div>
        )}
        {generatedImage && (
          <div className="text-center">
            <InteractiveImageViewer imageUrl={generatedImage} />
            <p className="text-xs text-stone-500 mt-2">{t('interactiveViewerHint')}</p>
            <p className="text-xs text-stone-500 mt-1">{t('previewDisclaimer')}</p>
            <button onClick={handleStartOver} className="mt-4 w-full bg-stone-200 text-stone-800 py-2 rounded-lg hover:bg-stone-300">
              {t('startOver')}
            </button>
          </div>
        )}
        {error && <p className="text-red-500 text-center">{error}</p>}
      </div>
    </Modal>
  );
};

export default TryOnModal;