import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../config/config';

const ProductCard = ({ product, onAddToCart }) => {
  if (!product) return null;
  const { _id, id, name, price, image, images, countInStock } = product;
  const productId = _id || id;
  const isOutOfStock = countInStock === 0;
  
  // Use first image from images array, fallback to image field, then placeholder
  const productImage = images && images.length > 0 
    ? getImageUrl(images[0])
    : getImageUrl(image);

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl overflow-hidden transform hover:-translate-y-1 transition-all duration-300 mb-4">
      <Link to={`/product/${productId}`} className="block relative">
        <div className="relative w-full h-48 sm:h-56 md:h-64 bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <img 
            src={productImage} 
            alt={name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => { e.target.src = '/placeholder.png'; }}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold text-sm sm:text-base">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>
      <div className="p-4 sm:p-5 flex flex-col mt-2">
        <Link to={`/product/${productId}`}>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            {name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            ${price?.toFixed ? price.toFixed(2) : price}
          </p>
          {!isOutOfStock && countInStock && (
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {countInStock} in stock
            </span>
          )}
        </div>
        <button 
          className={`w-full py-2.5 sm:py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
            isOutOfStock 
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg active:scale-95'
          }`}
          onClick={() => !isOutOfStock && onAddToCart?.(product)}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;



