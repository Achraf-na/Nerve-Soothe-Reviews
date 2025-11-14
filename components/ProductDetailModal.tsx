
import React, { useEffect } from 'react';
import { Product } from '../types';
import { CloseIcon, TagIcon, ArrowRightIcon } from './icons';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden transform transition-transform duration-300 scale-95 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
            @keyframes modal-enter {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
            }
            .animate-modal-enter {
                animation: modal-enter 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
            }
        `}</style>
        <div className="w-full md:w-1/2 h-64 md:h-auto">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover"/>
        </div>
        <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
            <div className="flex justify-between items-start">
                <div>
                    <span className="text-sm font-semibold text-indigo-600">{product.category}</span>
                    <h2 className="text-3xl font-bold mt-1 text-gray-900">{product.name}</h2>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors duration-200"
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>
            <p className="mt-4 text-gray-600 text-base leading-relaxed flex-grow">{product.longDescription}</p>
            <div className="mt-6">
                <h4 className="font-semibold text-gray-700">Tags:</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                    {product.tags.map(tag => (
                        <span key={tag} className="flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">
                            <TagIcon className="w-3 h-3 mr-1.5" />
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-200">
                <a
                    href={product.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
                >
                    Visit Website
                    <ArrowRightIcon className="w-5 h-5 ml-2" />
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
