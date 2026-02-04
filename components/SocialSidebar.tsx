import React from 'react';
import { Facebook, Youtube, Phone, MessageCircle, Globe } from 'lucide-react';

export const SocialSidebar: React.FC = () => {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 p-2">
      {/* Facebook */}
      <a 
        href="https://web.facebook.com/doantruongthptbenhai" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 md:w-12 md:h-12 bg-[#1877F2] text-white flex items-center justify-center rounded-l-lg shadow-lg hover:w-32 transition-all duration-300 group overflow-hidden relative"
        title="Facebook"
      >
        <div className="absolute left-0 w-10 md:w-12 flex justify-center">
          <Facebook size={20} />
        </div>
        <span className="opacity-0 group-hover:opacity-100 pl-8 text-sm font-bold whitespace-nowrap transition-opacity duration-300">Facebook</span>
      </a>

      {/* Zalo (Simulated) */}
      <a 
        href="#" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 md:w-12 md:h-12 bg-[#0068FF] text-white flex items-center justify-center rounded-l-lg shadow-lg hover:w-32 transition-all duration-300 group overflow-hidden relative"
        title="Zalo"
      >
        <div className="absolute left-0 w-10 md:w-12 flex justify-center">
          <div className="font-bold text-xs">Zalo</div>
        </div>
        <span className="opacity-0 group-hover:opacity-100 pl-8 text-sm font-bold whitespace-nowrap transition-opacity duration-300">Chat Zalo</span>
      </a>

      {/* Website */}
      <a 
        href="https://thptbenhai.quangtri.edu.vn" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 md:w-12 md:h-12 bg-primary-600 text-white flex items-center justify-center rounded-l-lg shadow-lg hover:w-32 transition-all duration-300 group overflow-hidden relative"
        title="Website Chính"
      >
        <div className="absolute left-0 w-10 md:w-12 flex justify-center">
          <Globe size={20} />
        </div>
        <span className="opacity-0 group-hover:opacity-100 pl-8 text-sm font-bold whitespace-nowrap transition-opacity duration-300">Website</span>
      </a>

      {/* Hotline */}
      <a 
        href="tel:02333820123" 
        className="w-10 h-10 md:w-12 md:h-12 bg-green-600 text-white flex items-center justify-center rounded-l-lg shadow-lg hover:w-36 transition-all duration-300 group overflow-hidden relative mt-4 animate-pulse"
        title="Hotline"
      >
        <div className="absolute left-0 w-10 md:w-12 flex justify-center">
          <Phone size={20} />
        </div>
        <span className="opacity-0 group-hover:opacity-100 pl-8 text-sm font-bold whitespace-nowrap transition-opacity duration-300">0233 3820 123</span>
      </a>
    </div>
  );
};