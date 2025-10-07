import React from 'react';

const Loader = ({ text = 'Loading...' }) => {
    return (
        <div style={{ padding: 24, textAlign: 'center' }}>{text}</div>
    );
};

export default Loader;


