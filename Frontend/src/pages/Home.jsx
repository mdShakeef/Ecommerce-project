import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setProducts, setError, addProduct, updateProduct, removeProduct } from '../store/slices/productSlice.js';
import { fetchProducts } from '../services/productService.js';
import ProductCard from '../components/ProductCard.jsx';
import { addToCart } from '../store/slices/cartSlice.js';
import socket from '../socket.js';

const Home = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.products);

  useEffect(() => {
    const run = async () => {
      try {
        dispatch(setLoading());
        const data = await fetchProducts();
        dispatch(setProducts(data));
      } catch (e) {
        dispatch(setError(e?.message || 'Failed to load products'));
      }
    };
    run();
  }, [dispatch]);

  // Real-time socket listeners
  useEffect(() => {
    socket.on('product_created', (product) => {
      console.log('🆕 New product created:', product);
      dispatch(addProduct(product));
    });

    socket.on('product_updated', (product) => {
      console.log('✏️ Product updated:', product);
      dispatch(updateProduct(product));
    });

    socket.on('product_deleted', (productId) => {
      console.log('🗑️ Product deleted:', productId);
      dispatch(removeProduct(productId));
    });

    return () => {
      socket.off('product_created');
      socket.off('product_updated');
      socket.off('product_deleted');
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-800 dark:to-purple-800 mt-4">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Welcome to E-Commerce
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto">
              Discover amazing products at unbeatable prices
            </p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4 sm:mb-0 mt-2">
            Featured Products
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <span className="hidden sm:inline">Showing {items?.length || 0} products</span>
          </div>
        </div>

        {/* Loading State */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="group relative animate-pulse">
                <div className="w-full h-64 sm:h-72 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden"></div>
                <div className="mt-4 space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {status === 'succeeded' && (
          <>
            {items?.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((p) => (
                  <ProductCard 
                    key={p.id || p._id} 
                    product={{ 
                      id: p.id || p._id, 
                      name: p.name, 
                      price: p.price, 
                      image: p.image || '/placeholder.png',
                      images: p.images || [],
                      countInStock: p.countInStock 
                    }} 
                    onAddToCart={(prod) => dispatch(addToCart(prod))} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 sm:py-16">
                <svg className="mx-auto h-16 w-16 sm:h-20 sm:w-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h3 className="mt-4 text-lg sm:text-xl font-medium text-gray-900 dark:text-white">No products available</h3>
                <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">Check back soon for new items!</p>
              </div>
            )}
          </>
        )}

        {/* Error State */}
        {status === 'failed' && (
          <div className="text-center py-12 sm:py-16">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 sm:p-8 max-w-md mx-auto">
              <svg className="mx-auto h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-red-800 dark:text-red-200">Failed to load products</h3>
              <p className="mt-2 text-sm text-red-600 dark:text-red-300">Please try refreshing the page</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Refresh Page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
