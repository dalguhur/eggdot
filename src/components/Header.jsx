import React from 'react';
import { ShoppingCart, User, Search } from 'lucide-react';

const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid var(--border)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--primary)', cursor: 'pointer' }}>
          HealthCheck<span style={{ color: 'var(--secondary)' }}>+</span>
        </div>
        
        <nav style={{ display: 'flex', gap: '30px', fontWeight: '600' }}>
          <a href="#">홈</a>
          <a href="#products">자가검사키트</a>
          <a href="#">반려동물용</a>
          <a href="#">고객지원</a>
        </nav>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Search size={24} style={{ cursor: 'pointer' }} />
          <User size={24} style={{ cursor: 'pointer' }} />
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={onCartClick}>
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: 'var(--accent)',
                color: 'white',
                fontSize: '0.7rem',
                padding: '2px 6px',
                borderRadius: '10px',
                fontWeight: '700'
              }}>
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
