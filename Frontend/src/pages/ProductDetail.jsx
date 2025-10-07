import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/productService.js';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice.js';
import socket from '../socket';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [status, setStatus] = useState('idle');
    const dispatch = useDispatch();

    useEffect(() => {
        const getProduct = async () => {
            try {
                setStatus('loading');
                const data = await fetchProductById(id);
                setProduct(data);
                setStatus('succeeded');
            } catch (e) {
                setStatus('failed');
            }
        };
        getProduct();

        socket.on('product_updated', (updatedProduct) => {
            if (updatedProduct._id === id) {
                getProduct();
            }
        });

        return () => {
            socket.off('product_updated');
        };
    }, [id]);

    if (status === 'loading') return <div className="container mt-8"><div className="skeleton h-8 w-32"></div></div>;
    if (!product) return <div className="container mt-8">Product not found</div>;

    return (
        <div className="container mt-8 mb-8">
            <div className="grid md:grid-cols-2 gap-6 mt-4">
                <img src={product.image || '/placeholder.png'} alt={product.name} className="w-full rounded-xl shadow-soft mb-4" />
                <div className="space-y-3 mt-4">
                    <h2 className="text-3xl font-bold mb-3">{product.name}</h2>
                    <div className="text-xl font-semibold">${product.price}</div>
                    <p className="text-slate-600">{product.description}</p>
                    <button className="btn" onClick={() => dispatch(addToCart({ id: product.id || product._id, name: product.name, price: product.price }))}>Add to Cart</button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;


