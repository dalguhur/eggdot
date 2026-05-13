import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card" style={{
      background: 'white',
      borderRadius: '24px',
      padding: '24px',
      boxShadow: 'var(--shadow)',
      transition: 'transform 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        height: '220px',
        background: '#F1F5F9',
        borderRadius: '16px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <img src={product.image} alt={product.name} style={{ width: '80%', objectFit: 'contain' }} />
      </div>

      <div style={{ flex: 1 }}>
        <span style={{ 
          fontSize: '0.8rem', 
          fontWeight: '700', 
          color: product.category === 'pet' ? 'var(--secondary)' : 'var(--primary)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          {product.category === 'pet' ? '반려동물용' : '인체용'}
        </span>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: '8px 0' }}>{product.name}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '12px' }}>{product.description}</p>
        <div style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--primary)', marginBottom: '20px' }}>
          "{product.marketing}"
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '700' }}>
          {product.price.toLocaleString()}원
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          style={{
            background: 'var(--primary)',
            color: 'white',
            width: '45px',
            height: '45px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Plus size={24} />
        </button>
      </div>
    </div>
  );
};

const ProductList = ({ products, onAddToCart }) => {
  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};

export default ProductList;
