import React from 'react';
import { Link, Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Admin.css';

const AdminDashboard = () => {
    // Assuming your user state has a `role` property
    const { user } = useSelector((state) => state.auth);

    // If user is not an admin, redirect to homepage or a login page
    if (!user || user.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="admin-dashboard">
            <aside className="admin-sidebar">
                <h2>Admin Menu</h2>
                <nav>
                    <ul>
                        <li><Link to="/admin/manage-products">Manage Products</Link></li>
                        {/* You can add more admin links here later */}
                        {/* <li><Link to="/admin/manage-orders">Manage Orders</Link></li> */}
                    </ul>
                </nav>
            </aside>
            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminDashboard;