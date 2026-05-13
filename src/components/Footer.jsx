import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: '#1E293B', color: 'white', padding: '100px 0 50px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '50px', marginBottom: '80px' }}>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#3B82F6', marginBottom: '25px' }}>
              HealthCheck<span style={{ color: '#10B981' }}>+</span>
            </div>
            <p style={{ color: '#94A3B8', lineHeight: '1.8' }}>
              우리는 모든 생명이 집에서도 최상의 건강 관리를 받을 수 있는 세상을 꿈꿉니다.
              전문 의료 데이터와 간편한 인터페이스의 만남.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '25px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', color: '#94A3B8', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li>회사 소개</li>
              <li>키트 사용 가이드</li>
              <li>공식 인증서</li>
              <li>대량 구매 문의</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '25px' }}>Contact</h4>
            <ul style={{ listStyle: 'none', color: '#94A3B8', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                1588-0000
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                support@healthcheckplus.com
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                서울특별시 강남구 테헤란로
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '25px' }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ background: '#334155', padding: '10px', borderRadius: '50%', cursor: 'pointer' }}>IG</div>
              <div style={{ background: '#334155', padding: '10px', borderRadius: '50%', cursor: 'pointer' }}>FB</div>
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #334155', paddingTop: '30px', textAlign: 'center', color: '#64748B', fontSize: '0.9rem' }}>
          © 2026 HealthCheck+. All rights reserved. 본 키트는 자가 보조 도구이며 질병의 최종 진단은 전문가와 상의하십시오.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
