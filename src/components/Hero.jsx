import React from 'react';

const Hero = () => {
  return (
    <section style={{
      padding: '160px 0 100px',
      background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)',
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '60px',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ flex: 1 }} className="fade-in">
          <h4 style={{ color: 'var(--primary)', fontWeight: '700', marginBottom: '15px', letterSpacing: '1px' }}>
            YOUR HEALTH, YOUR CONTROL
          </h4>
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '25px', fontWeight: '800' }}>
            병원 방문 없이,<br />
            <span style={{ color: 'var(--primary)' }}>집에서 간편하게</span><br />
            건강을 체크하세요.
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '500px' }}>
            당신의 몸이 보내는 작은 신호들, 무시하고 계시지는 않나요? 
            HealthCheck+는 전국민의 건강한 삶을 위해 가장 정확하고 간편한 자가 검사 솔루션을 제공합니다.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button style={{
              background: 'var(--primary)',
              color: 'white',
              padding: '18px 35px',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              boxShadow: '0 10px 20px rgba(0, 102, 255, 0.2)'
            }}>
              전체 키트 보기
            </button>
            <button style={{
              background: 'white',
              color: 'var(--primary)',
              padding: '18px 35px',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              border: '1px solid var(--border)'
            }}>
              반려동물용 키트
            </button>
          </div>
          
          <div style={{ marginTop: '50px', display: 'flex', gap: '40px' }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>99.8%</div>
              <div style={{ color: 'var(--text-muted)' }}>정확도</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>1.2M+</div>
              <div style={{ color: 'var(--text-muted)' }}>누적 판매량</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>24h</div>
              <div style={{ color: 'var(--text-muted)' }}>상시 모니터링</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, position: 'relative' }} className="fade-in">
          <div style={{
            position: 'absolute',
            width: '120%',
            height: '120%',
            background: 'radial-gradient(circle, rgba(0,102,255,0.1) 0%, rgba(255,255,255,0) 70%)',
            top: '-10%',
            left: '-10%',
            zIndex: -1
          }}></div>
          <img 
            src="/hero.png" 
            alt="Health Kit Hero" 
            style={{ 
              width: '100%', 
              borderRadius: '30px', 
              boxShadow: 'var(--shadow)',
              transform: 'perspective(1000px) rotateY(-5deg)'
            }} 
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
