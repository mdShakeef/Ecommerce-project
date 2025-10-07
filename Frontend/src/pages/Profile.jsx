import React, { useEffect, useState } from 'react';
import { getProfile } from '../services/authService.js';
import { useDispatch } from 'react-redux';
import { logout as logoutAction } from '../store/slices/authSlice.js';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import socket from '../socket.js';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('profile');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const run = async () => {
            try {
                const data = await getProfile();
                setUser(data);
                await fetchOrders();
            } catch { }
        };
        run();
    }, []);

    // Real-time order updates
    useEffect(() => {
        socket.on('order_updated', (order) => {
            setOrders(prev => prev.map(o => o._id === order._id ? order : o));
        });

        return () => {
            socket.off('order_updated');
        };
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await api.get('/orders/myorders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data || []);
        } catch (err) {
            console.error('Failed to fetch orders:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };

    const getStatusBadge = (order) => {
        if (order.isDelivered) {
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Delivered</span>;
        } else if (order.isPaid) {
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Processing</span>;
        } else {
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending Payment</span>;
        }
    };

    if (!user) return (
        <div className="min-h-screen flex items-center justify-center mt-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 mt-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 mt-4">My Account</h1>

                {/* Tabs */}
                <div className="mb-8 border-b border-gray-200 dark:border-gray-700">
                    <nav className="flex space-x-8">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                activeTab === 'profile'
                                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                            }`}
                        >
                            Profile
                        </button>
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                activeTab === 'orders'
                                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                            }`}
                        >
                            My Orders ({orders.length})
                        </button>
                    </nav>
                </div>

                {/* Profile Tab */}
                {activeTab === 'profile' && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 max-w-2xl mt-4">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
                        <div className="space-y-4 mt-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                                <div className="text-gray-900 dark:text-white font-medium">{user.name}</div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                                <div className="text-gray-900 dark:text-white font-medium">{user.email}</div>
                            </div>
                            {user.isAdmin && (
                                <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4">
                                    <p className="text-indigo-800 dark:text-indigo-200 font-medium">
                                        ✓ Admin Account
                                    </p>
                                    <button
                                        onClick={() => navigate('/admin')}
                                        className="mt-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                                    >
                                        Go to Admin Dashboard →
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                            <button
                                onClick={() => { dispatch(logoutAction()); navigate('/login'); }}
                                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div className="mt-4">
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                            </div>
                        ) : orders.length === 0 ? (
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
                                <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No orders yet</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">Start shopping to see your orders here</p>
                                <button
                                    onClick={() => navigate('/')}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                                >
                                    Start Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {orders.map(order => (
                                    <div key={order._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                                        <div className="p-6">
                                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
                                                    <p className="font-mono text-sm font-medium text-gray-900 dark:text-white">#{order._id.slice(-8)}</p>
                                                </div>
                                                <div className="mt-2 sm:mt-0">
                                                    {getStatusBadge(order)}
                                                </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">{new Date(order.createdAt).toLocaleDateString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">${order.totalPrice?.toFixed(2)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Payment</p>
                                                    <p className="font-medium text-gray-900 dark:text-white capitalize">{order.paymentMethod}</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-3">
                                                <button
                                                    onClick={() => handleViewOrder(order)}
                                                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                                                >
                                                    View Details
                                                </button>
                                                {!order.isPaid && (
                                                    <button
                                                        onClick={() => navigate('/checkout')}
                                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                                                    >
                                                        Pay Now
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Order Details Modal */}
                {showModal && selectedOrder && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Details</h2>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 font-mono">#{selectedOrder._id}</p>
                                    </div>
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Order Items */}
                                <div className="mb-6">
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Items</h3>
                                    <div className="space-y-3">
                                        {selectedOrder.orderItems?.map((item, index) => (
                                            <div key={index} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {item.qty} × ${item.price}</p>
                                                </div>
                                                <p className="font-medium text-gray-900 dark:text-white">${(item.qty * item.price).toFixed(2)}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Shipping Address */}
                                <div className="mb-6">
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Shipping Address</h3>
                                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-sm text-gray-600 dark:text-gray-400">
                                        <p>{selectedOrder.shippingAddress?.address}</p>
                                        <p>{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.postalCode}</p>
                                        <p>{selectedOrder.shippingAddress?.country}</p>
                                    </div>
                                </div>

                                {/* Order Summary */}
                                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600 dark:text-gray-400">Items:</span>
                                            <span className="text-gray-900 dark:text-white">${selectedOrder.itemsPrice?.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600 dark:text-gray-400">Shipping:</span>
                                            <span className="text-gray-900 dark:text-white">${selectedOrder.shippingPrice?.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600 dark:text-gray-400">Tax:</span>
                                            <span className="text-gray-900 dark:text-white">${selectedOrder.taxPrice?.toFixed(2)}</span>
                                        </div>
                                        <div className="border-t border-gray-300 dark:border-gray-600 pt-2 flex justify-between font-semibold">
                                            <span className="text-gray-900 dark:text-white">Total:</span>
                                            <span className="text-indigo-600 dark:text-indigo-400">${selectedOrder.totalPrice?.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">Payment Status</h3>
                                        {selectedOrder.isPaid ? (
                                            <p className="text-sm text-green-600 dark:text-green-400">✓ Paid</p>
                                        ) : (
                                            <p className="text-sm text-yellow-600 dark:text-yellow-400">⚠ Pending</p>
                                        )}
                                    </div>
                                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">Delivery Status</h3>
                                        {selectedOrder.isDelivered ? (
                                            <p className="text-sm text-green-600 dark:text-green-400">✓ Delivered</p>
                                        ) : (
                                            <p className="text-sm text-yellow-600 dark:text-yellow-400">⚠ Processing</p>
                                        )}
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShowModal(false)}
                                    className="w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium py-3 rounded-lg transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;


