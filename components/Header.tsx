import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';
import { Menu, X, GraduationCap, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems: NavItem[] = [
  { label: 'Trang chủ', path: '/' },
  { label: 'Giới thiệu', path: '/' }, // Anchors usually, but simplified for routing
  { label: 'Tin tức & Tuyển sinh', path: '/news' },
  { label: 'Tra cứu điểm', path: '/scores' },
  { label: 'Liên hệ', path: '#footer' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-4 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary-200 transition-transform group-hover:scale-105">
            <GraduationCap size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-slate-900 leading-none">THCS&THPT Bến Hải</span>
            <span className="text-xs text-slate-500 font-medium tracking-wider">QUẢNG TRỊ</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive 
                    ? 'text-primary-600 font-semibold' 
                    : 'text-slate-600 hover:text-primary-600'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative hidden lg:block">
            <input 
              type="text" 
              placeholder="Tìm kiếm..." 
              className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-primary-500 w-48 transition-all focus:w-64"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          </div>
          <Link to="/scores" className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary-200 transition-all hover:-translate-y-0.5 active:translate-y-0">
            Đăng nhập
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl p-4 flex flex-col gap-4 animate-fade-in-down">
          {navItems.map((item) => (
             <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700 py-2 border-b border-slate-50 last:border-none"
             >
               {item.label}
             </Link>
          ))}
           <Link to="/scores" onClick={() => setIsMobileMenuOpen(false)} className="bg-primary-600 text-white py-3 rounded-lg text-center font-bold">
            Đăng nhập
          </Link>
        </div>
      )}
    </header>
  );
};
