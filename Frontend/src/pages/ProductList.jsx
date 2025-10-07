import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setProducts, setError } from '../store/slices/productSlice.js';
import { fetchProducts } from '../services/productService.js';
import ProductCard from '../components/ProductCard.jsx';
import { addToCart } from '../store/slices/cartSlice.js';
import socket from '../socket';

const ProductList = () => {
    const dispatch = useDispatch();
    const { items, status } = useSelector((s) => s.products);

    useEffect(() => {
        const getProducts = async () => {
            try {
                dispatch(setLoading());
                const data = await fetchProducts();
                dispatch(setProducts(data));
            } catch (e) {
                dispatch(setError(e?.message || 'Failed to load products'));
            }
        };
        getProducts();

        socket.on('product_created', () => {
            getProducts();
        });

        socket.on('product_updated', () => {
            getProducts();
        });

        socket.on('product_deleted', () => {
            getProducts();
        });

        return () => {
            socket.off('product_created');
            socket.off('product_updated');
            socket.off('product_deleted');
        };
    }, [dispatch]);

    return (
        <div className="container mt-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 mt-4">Products</h2>
            {status === 'loading' && <div className="skeleton h-8 w-28 mb-3"></div>}
            <div className="grid">
                {items?.map((p) => (
                    <ProductCard key={p.id || p._id} product={{ id: p.id || p._id, name: p.name, price: p.price, image: p.image || '/placeholder.png' }} onAddToCart={(prod) => dispatch(addToCart(prod))} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;


