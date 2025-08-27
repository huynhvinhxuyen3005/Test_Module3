import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`http://localhost:3001/products/${id}`);
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
      } else {
        console.error('Product not found');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN').format(price);
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  if (!product) {
    return <div className="error">Không tìm thấy sản phẩm</div>;
  }

  return (
    <div className="product-detail-container">
      <div className="product-card">
        <h1>Chi tiết sản phẩm</h1>
        
        <div className="product-info">
          <div className="info-row">
            <label>Tên sản phẩm:</label>
            <span className="product-title">{product.title}</span>
          </div>
          
          <div className="info-row">
            <label>Mô tả:</label>
            <span className="product-description">{product.description}</span>
          </div>
          
          <div className="info-row">
            <label>Giá:</label>
            <span className="product-price">{formatPrice(product.price)} VND</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="back-button"
        >
          Trở lại
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
