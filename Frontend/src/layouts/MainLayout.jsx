import React from 'react';
import ModernHeader from '../components/ModernHeader.jsx';
import Footer from '../components/Footer.jsx';
import RealtimeNotification from '../components/RealtimeNotification.jsx';

const MainLayout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
            <ModernHeader />
            <RealtimeNotification />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;


