import React, { useState, useEffect } from "react";
import "./EditProductToggle.css";

export default function EditProductToggle({ isOpen, onClose, product, onSubmit }) {
    const [formData, setFormData] = useState({
        name: "",
        brand: "",
        originalPrice: "",
        price: "",
        stock: "",
        category: "",
        description: ""
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || "",
                brand: product.brand || "",
                originalPrice: product.originalPrice || "",
                price: product.price || "",
                stock: product.stock || "",
                category: product.category || "",
                description: product.description || ""
            });
        }
    }, [product]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData, product._id);
    };

    return (
        <div className="edit-overlay">
            <div className="edit-box">
                <h2>Edit Product</h2>

                <form onSubmit={handleSubmit}>
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Product Name" />
                    <input name="brand" value={formData.brand} onChange={handleChange} placeholder="Brand" />
                    <input type="number" name="originalPrice" value={formData.originalPrice} onChange={handleChange} placeholder="Original Price" />
                    <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" />
                    <input type="number" name="stock" value={formData.stock} onChange={handleChange} placeholder="Stock" />
                    <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" />
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" />

                    <div className="edit-actions">
                        <button type="button" className="cancel-btn" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="save-btn">
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
