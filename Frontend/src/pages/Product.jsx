import React from 'react';
import { addToCart } from '../store/slices/cartSlice';

export default function ProductPage(props) {
  const { product, qty, setQty } = props;

  const addToCartHandler = () => {
    props.dispatch(addToCart({
      ...product,
      quantity: qty
    }));
  };

  if (!product) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img 
            src={product.images?.[0] || 'https://via.placeholder.com/300'} 
            alt={product.name} 
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-gray-800 mb-4">Price: ${product.price}</p>
          <p className={`text-lg font-medium ${product.countInStock > 0 ? 'text-green-600' : 'text-red-600'} mb-4`}>
            Stock: {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
          </p>
          <div className="flex items-center mb-4">
            <label htmlFor="qty" className="mr-2 font-medium">Qty:</label>
            <input 
              id="qty"
              type="number" 
              value={qty} 
              min="1" 
              max={product.countInStock} 
              onChange={e => setQty(Number(e.target.value))} 
              className="w-20 p-2 border border-gray-300 rounded-md"
              disabled={product.countInStock === 0}
            />
          </div>
          <button 
            onClick={addToCartHandler} 
            disabled={product.countInStock === 0}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}