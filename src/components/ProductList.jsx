import React, { useState } from 'react';
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, categories, onAddToCart, onViewDetails }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('');

    let filteredProducts = products
        .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
        .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                     p.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (sortBy === 'name') filteredProducts.sort((a,b) => a.name.localeCompare(b.name));
    if (sortBy === 'price') filteredProducts.sort((a,b) => a.price - b.price);
    if (sortBy === 'rating') filteredProducts.sort((a,b) => b.rating - a.rating);

    return (
        <div className="product-list-container">
            <div className="header">
                <h1>🛍️ ร้านค้าออนไลน์</h1>
                <p>Lab 3.2 - การสร้าง Components และ Props</p>
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <label htmlFor="category-select">หมวดหมู่: </label>
                <select 
                    id="category-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{ padding: '5px', fontSize: '16px', marginRight: '10px' }}
                >
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                <input 
                    type="text" 
                    placeholder="ค้นหาสินค้า..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ padding: '5px', fontSize: '16px', marginRight: '10px' }}
                />

                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '5px', fontSize: '16px' }}>
                    <option value="">เรียงลำดับ</option>
                    <option value="name">ชื่อ</option>
                    <option value="price">ราคา</option>
                    <option value="rating">คะแนน</option>
                </select>
            </div>

            <div className="products-grid">
                {filteredProducts.length > 0 ? filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                        onViewDetails={onViewDetails}
                    />
                )) : (
                    <p style={{ textAlign: 'center', fontSize: '18px' }}>ไม่พบสินค้าที่ค้นหา</p>
                )}
            </div>
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.arrayOf(PropTypes.object).isRequired,
    categories: PropTypes.arrayOf(PropTypes.object).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductList;
