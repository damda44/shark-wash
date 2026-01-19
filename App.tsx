
import React, { useState, useEffect, useCallback } from 'react';
import { SiteContent, PortfolioItem, ReviewItem } from './types';
import { INITIAL_CONTENT } from './constants';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [content, setContent] = useState<SiteContent>(INITIAL_CONTENT);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('sharkwash_cms_data');
    if (saved) {
      try {
        setContent(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved content", e);
      }
    }
  }, []);

  // Save to local storage
  const saveContent = (newContent: SiteContent) => {
    setContent(newContent);
    localStorage.setItem('sharkwash_cms_data', JSON.stringify(newContent));
    document.title = newContent.seoTitle;
  };

  const handleUpdateField = (field: keyof SiteContent, value: string) => {
    saveContent({ ...content, [field]: value });
  };

  const addPortfolio = () => {
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      title: '새 프로젝트',
      description: '설명을 입력하세요',
      imageUrl: 'https://picsum.photos/800/600'
    };
    saveContent({ ...content, portfolios: [...content.portfolios, newItem] });
  };

  const deletePortfolio = (id: string) => {
    saveContent({ ...content, portfolios: content.portfolios.filter(p => p.id !== id) });
  };

  const addReview = () => {
    const newItem: ReviewItem = {
      id: Date.now().toString(),
      author: '새 작성자',
      content: '리뷰 내용을 작성하세요',
      rating: 5
    };
    saveContent({ ...content, reviews: [...content.reviews, newItem] });
  };

  const deleteReview = (id: string) => {
    saveContent({ ...content, reviews: content.reviews.filter(r => r.id !== id) });
  };

  return (
    <div className={`min-h-screen ${isAdmin ? 'pt-20' : ''}`}>
      {/* Admin Toggle */}
      <button 
        onClick={() => setIsAdmin(!isAdmin)}
        className="fixed bottom-8 right-8 z-50 bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl hover:bg-gold transition-all font-bold flex items-center gap-2"
      >
        <i className={`fas ${isAdmin ? 'fa-eye' : 'fa-cog'}`}></i>
        {isAdmin ? '미리보기 모드' : '관리자 모드'}
      </button>

      {/* Admin Panel Overlay */}
      {isAdmin && (
        <div className="fixed top-0 left-0 w-full bg-slate-900 text-white z-40 p-4 flex flex-wrap gap-4 items-center justify-between shadow-lg overflow-x-auto">
          <div className="flex items-center gap-4">
            <span className="font-bold text-gold">SEO 설정:</span>
            <input 
              type="text" 
              placeholder="사이트 제목" 
              className="bg-slate-700 p-2 rounded text-sm w-48"
              value={content.seoTitle}
              onChange={(e) => handleUpdateField('seoTitle', e.target.value)}
            />
            <input 
              type="text" 
              placeholder="SEO 설명" 
              className="bg-slate-700 p-2 rounded text-sm w-64"
              value={content.seoDescription}
              onChange={(e) => handleUpdateField('seoDescription', e.target.value)}
            />
          </div>
          <div className="flex gap-2">
             <button onClick={addPortfolio} className="bg-blue-600 px-3 py-1 rounded text-sm">+ 포트폴리오</button>
             <button onClick={addReview} className="bg-green-600 px-3 py-1 rounded text-sm">+ 리뷰</button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="absolute top-0 w-full z-30 px-6 py-8 flex justify-between items-center bg-transparent">
        <div className="text-2xl font-bold tracking-tighter text-slate-800 flex items-center gap-2">
          <i className="fas fa-shark text-gold"></i>
          {isAdmin ? (
            <input 
              className="bg-white/50 border border-gold px-2 py-1"
              value={content.companyName}
              onChange={(e) => handleUpdateField('companyName', e.target.value)}
            />
          ) : content.companyName}
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-slate-600">
          <a href="#services" className="hover:text-gold">Services</a>
          <a href="#portfolio" className="hover:text-gold">Portfolio</a>
          <a href="#reviews" className="hover:text-gold">Reviews</a>
        </nav>
        <button className="bg-gold text-white px-8 py-3 rounded-sm font-bold text-sm tracking-widest hover:bg-slate-800 transition-all">
          CONSULTING
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={content.heroImage} 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-[0.8]"
          />
          {isAdmin && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <input 
                type="text" 
                className="bg-white/90 p-2 rounded w-1/2" 
                placeholder="히어로 이미지 URL"
                value={content.heroImage}
                onChange={(e) => handleUpdateField('heroImage', e.target.value)}
              />
            </div>
          )}
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-md">
            {isAdmin ? (
              <textarea 
                className="bg-black/50 border border-gold w-full p-2 text-center"
                rows={2}
                value={content.heroTitle}
                onChange={(e) => handleUpdateField('heroTitle', e.target.value)}
              />
            ) : content.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto">
            {isAdmin ? (
              <textarea 
                className="bg-black/50 border border-gold w-full p-2 text-center"
                rows={2}
                value={content.heroSubtitle}
                onChange={(e) => handleUpdateField('heroSubtitle', e.target.value)}
              />
            ) : content.heroSubtitle}
          </p>
          <div className="flex justify-center gap-4">
            <a href="#portfolio" className="border-2 border-white text-white px-10 py-4 font-bold tracking-widest hover:bg-white hover:text-slate-900 transition-all">
              VIEW WORK
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Excellence</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800">최상의 서비스를 제공합니다</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {content.services.map((service, index) => (
            <div key={service.id} className="text-center p-8 border border-slate-100 hover:shadow-xl transition-all group">
              <div className="text-5xl text-gold mb-6 group-hover:scale-110 transition-all">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800">완벽함의 결과물</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {content.portfolios.map((item) => (
            <div key={item.id} className="relative group overflow-hidden bg-white shadow-md rounded-lg">
              <img src={item.imageUrl} alt={item.title} className="w-full h-80 object-cover group-hover:scale-110 transition-all duration-500" />
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-slate-500 text-sm">{item.description}</p>
              </div>
              {isAdmin && (
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                   <button 
                    onClick={() => deletePortfolio(item.id)}
                    className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                   >
                    <i className="fas fa-trash text-xs"></i>
                   </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Review Section */}
      <section id="reviews" className="py-24 px-6 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Customer Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold">고객님들의 소중한 후기</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {content.reviews.map((review) => (
            <div key={review.id} className="bg-slate-800 p-10 relative">
              <i className="fas fa-quote-left text-gold text-3xl mb-6 opacity-30"></i>
              <p className="text-lg italic text-slate-300 mb-8 leading-relaxed">"{review.content}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-gold">{review.author}</h5>
                  <div className="flex gap-1 mt-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star text-xs text-gold"></i>
                    ))}
                  </div>
                </div>
                {isAdmin && (
                  <button 
                    onClick={() => deleteReview(review.id)}
                    className="text-red-400 hover:text-red-200"
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-bold text-white mb-6 tracking-tighter flex items-center gap-2">
              <i className="fas fa-shark text-gold"></i>
              {content.companyName}
            </h3>
            <p className="max-w-md mb-8 leading-relaxed">
              우리는 단순한 세차가 아니라 고객님의 품격을 닦습니다. 프리미엄 광택부터 정밀 코팅까지, 비교할 수 없는 완성도를 경험하세요.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-slate-700 rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 border border-slate-700 rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all"><i className="fab fa-facebook"></i></a>
              <a href="#" className="w-10 h-10 border border-slate-700 rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-gold mt-1"></i>
                <span>{content.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-envelope text-gold mt-1"></i>
                <span>{content.contactEmail}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Business Info</h4>
            <ul className="space-y-2 text-sm">
              <li>상호명: {content.companyName}</li>
              <li>대표자: 홍길동</li>
              <li>사업자등록번호: 123-45-67890</li>
              <li>통신판매업신고: 제2024-서울강남-0000호</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-slate-800 text-center text-xs tracking-widest uppercase">
          &copy; 2024 {content.companyName}. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
};

export default App;
