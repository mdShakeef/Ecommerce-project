import React, { useEffect, useState } from 'react';
import socket from '../socket.js';

const RealtimeNotification = () => {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    socket.on('product_created', (product) => {
      setNotification({
        type: 'success',
        message: `New product added: ${product.name}`,
      });
      setTimeout(() => setNotification(null), 5000);
    });

    socket.on('product_updated', (product) => {
      setNotification({
        type: 'info',
        message: `Product updated: ${product.name}`,
      });
      setTimeout(() => setNotification(null), 5000);
    });

    socket.on('product_deleted', (productId) => {
      setNotification({
        type: 'warning',
        message: 'A product has been removed',
      });
      setTimeout(() => setNotification(null), 5000);
    });

    return () => {
      socket.off('product_created');
      socket.off('product_updated');
      socket.off('product_deleted');
    };
  }, []);

  if (!notification) return null;

  const bgColor = {
    success: 'bg-green-500',
    info: 'bg-blue-500',
    warning: 'bg-orange-500',
  }[notification.type];

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div className={`${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-3`}>
        <div className="flex-1">
          <p className="font-medium">{notification.message}</p>
        </div>
        <button
          onClick={() => setNotification(null)}
          className="text-white hover:text-gray-200"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default RealtimeNotification;
