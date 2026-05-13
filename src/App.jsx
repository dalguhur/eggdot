import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Footer from './components/Footer';

const products = [
  {
    id: 1,
    name: "스마트 소변 검사 키트 (인체용)",
    category: "human",
    price: 15000,
    image: "/urine_kit.png",
    description: "30초 만에 확인하는 10가지 신장 및 당뇨 지표",
    marketing: "내 몸의 경고, 소변이 보내는 신호를 놓치지 마세요."
  },
  {
    id: 2,
    name: "대장 자가 검사 키트",
    category: "human",
    price: 28000,
    image: "/hero.png", // Using hero as placeholder or generating more later
    description: "집에서 간편하게 확인하는 대장 건강 상태",
    marketing: "부끄러움보다 건강이 먼저입니다. 집에서 비밀스럽게 체크하세요."
  },
  {
    id: 3,
    name: "반려동물 스마트 소변 키트",
    category: "pet",
    price: 18000,
    image: "/pet_kit.png",
    description: "말 못하는 아이들을 위한 가장 확실한 건강 체크",
    marketing: "반려동물은 아파도 티를 내지 않습니다. 당신이 먼저 알아주세요."
  },
  {
    id: 4,
    name: "종합 알러지 자가 키트",
    category: "human",
    price: 45000,
    image: "/urine_kit.png",
    description: "60여 가지 알러지 요인을 한 번에 파악",
    marketing: "이유 없는 가려움과 재채기, 이제 원인을 찾아보세요."
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Optional: Open cart drawer when adding
    // setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  return (
    <div className="app">
      <Header cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <div id="products" className="container" style={{ paddingBottom: '80px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', textAlign: 'center', fontWeight: '700' }}>
            우리의 건강 솔루션
          </h2>
          <ProductList products={products} onAddToCart={addToCart} />
        </div>
      </main>
      <Footer />
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />
    </div>
  );
}

export default App;
