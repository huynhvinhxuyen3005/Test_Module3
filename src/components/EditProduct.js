import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EditProduct.css';

const EditProduct = () => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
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
        setFormData({
          title: data.title,
          price: data.price,
          description: data.description
        });
      } else {
        console.error('Product not found');
        navigate('/');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      navigate('/');
    } finally {
      setInitialLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:3001/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Cập nhật sản phẩm thành công!');
        navigate('/');
      } else {
        alert('Có lỗi xảy ra khi cập nhật sản phẩm!');
      }
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Có lỗi xảy ra khi cập nhật sản phẩm!');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="edit-product-container">
      <div className="form-card">
        <h1>Sửa sản phẩm</h1>
        
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="title">Tên sản phẩm:</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Giá:</label>
            <input
              type="text"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Mô tả:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="form-textarea"
            />
          </div>

          <div className="form-buttons">
            <button 
              type="submit" 
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Đang cập nhật...' : 'Sửa'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/')}
              className="back-button"
            >
              Trở lại
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
