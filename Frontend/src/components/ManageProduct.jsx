import React, { useState } from 'react';

const ManageProduct = () => {
    // Mock product data - in a real app, you'd fetch this from your API
    const [products, setProducts] = useState([
        { id: 1, name: 'Product 1', price: 100, stock: 10 },
        { id: 2, name: 'Product 2', price: 200, stock: 5 },
        { id: 3, name: 'Product 3', price: 150, stock: 20 },
    ]);

    const handleAddProduct = () => {
        console.log('Add new product');
        // In a real app, this would likely navigate to a new page or open a modal
    };

    const handleEditProduct = (productId) => {
        console.log('Edit product:', productId);
        // Logic to edit a product
    };

    const handleDeleteProduct = (productId) => {
        console.log('Delete product:', productId);
        setProducts(products.filter(p => p.id !== productId));
    };

    return (
        <div className="manage-product">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>Manage Products</h2>
                <button onClick={handleAddProduct} className="btn">Add New Product</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>${product.price}</td>
                            <td>{product.stock}</td>
                            <td>
                                <button onClick={() => handleEditProduct(product.id)} className="btn btn-sm">Edit</button>
                                <button onClick={() => handleDeleteProduct(product.id)} className="btn btn-sm btn-danger">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ManageProduct;