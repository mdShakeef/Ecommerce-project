import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
    <div className="container text-center">
        <h2 className="text-3xl font-bold mb-3">Page not found</h2>
        <Link className="btn" to="/">Go Home</Link>
    </div>
);

export default NotFound;


