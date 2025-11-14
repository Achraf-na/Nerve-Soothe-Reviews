import React from 'react';
import { Product } from '../types';
import { StarIcon } from './icons';

interface ProductCardProps {
  product: Product;
}

const getBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
        case "editor's pick":
            return 'bg-purple-100 text-purple-800';
        case 'best value':
            return 'bg-green-100 text-green-800';
        case 'top rated':
            return 'bg-yellow-100 text-yellow-800';
        case 'new':
            return 'bg-blue-100 text-blue-800';
        case 'free tier':
            return 'bg-gray-100 text-gray-800';
        case 'deals':
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer" className="block group bg-white rounded-lg border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
                <img src={product.logoUrl} alt={`${product.name} logo`} className="w-12 h-12 object-contain rounded-md" />
                <div>
                    <h3 className="text-base font-bold text-gray-900">{product.name}</h3>
                     {product.rating && (
                        <div className="flex items-center mt-1">
                            <StarIcon className="w-4 h-4 text-yellow-400" />
                            <span className="text-xs text-gray-600 font-semibold ml-1">{product.rating.toFixed(1)}</span>
                        </div>
                    )}
                </div>
            </div>
             {product.isSponsored && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Sponsored</span>
            )}
        </div>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed h-20">
            {product.description}
        </p>
      </div>
      <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-200">
        <div className="flex flex-wrap gap-2">
            {product.badges?.map(badge => (
                <span key={badge} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getBadgeColor(badge)}`}>
                    {badge}
                </span>
            ))}
        </div>
      </div>
    </a>
  );
};

export default ProductCard;
