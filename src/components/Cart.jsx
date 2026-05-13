import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onRemove, onUpdateQty }) => {
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 2000,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      {/* Overlay */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(4px)'
        }} 
      />

      {/* Drawer */}
      <div className="fade-in" style={{
        width: '450px',
        maxWidth: '100%',
        background: 'white',
        height: '100%',
        position: 'relative',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        padding: '30px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700' }}>장바구니</h2>
          <button onClick={onClose} style={{ background: '#F1F5F9', padding: '10px', borderRadius: '50%' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '30px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--text-muted)' }}>
              <ShoppingBag size={64} style={{ marginBottom: '20px', opacity: 0.3 }} />
              <p>장바구니가 비어 있습니다.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cartItems.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  gap: '15px',
                  padding: '15px',
                  borderRadius: '16px',
                  background: '#F8FAFC',
                  position: 'relative'
                }}>
                  <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain', background: 'white', borderRadius: '12px' }} />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '5px' }}>{item.name}</h4>
                    <div style={{ fontWeight: '700', color: 'var(--primary)', marginBottom: '10px' }}>
                      {item.price.toLocaleString()}원
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        background: 'white', 
                        borderRadius: '8px', 
                        padding: '4px 8px',
                        border: '1px solid var(--border)'
                      }}>
                        <button onClick={() => onUpdateQty(item.id, -1)} style={{ background: 'none' }}><Minus size={16} /></button>
                        <span style={{ width: '30px', textAlign: 'center', fontWeight: '600' }}>{item.quantity}</span>
                        <button onClick={() => onUpdateQty(item.id, 1)} style={{ background: 'none' }}><Plus size={16} /></button>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => onRemove(item.id)}
                    style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', color: '#EF4444' }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>총 합계</span>
            <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>{total.toLocaleString()}원</span>
          </div>
          <button style={{
            width: '100%',
            background: 'var(--primary)',
            color: 'white',
            padding: '20px',
            borderRadius: '16px',
            fontSize: '1.1rem',
            fontWeight: '700',
            boxShadow: '0 10px 20px rgba(0, 102, 255, 0.2)'
          }}>
            구매하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
