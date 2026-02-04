import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Youtube, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold">BH</span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold leading-tight">Trường THPT Bến Hải</h3>
                <span className="text-xs text-slate-400">Tỉnh Quảng Trị</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Phát huy truyền thống hiếu học trên mảnh đất lũy thép Vĩnh Linh anh hùng. 
              Nơi chắp cánh ước mơ cho các thế hệ học sinh.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/truongthptbenhai" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors">
                <Youtube size={18} />
              </a>
              <a href="https://thptbenhai.quangtri.edu.vn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 transition-colors">
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-primary-500 pl-3">Liên kết nhanh</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><a href="#" className="hover:text-primary-400 transition-colors hover:translate-x-1 inline-block">Giới thiệu nhà trường</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors hover:translate-x-1 inline-block">Cơ cấu tổ chức</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors hover:translate-x-1 inline-block">Tin tức - Sự kiện</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors hover:translate-x-1 inline-block">Tài nguyên dạy học</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors hover:translate-x-1 inline-block">Tra cứu điểm thi</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 border-l-4 border-primary-500 pl-3">Thông tin liên hệ</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 shrink-0 mt-1" size={18} />
                <span>Thôn Lâm Cao, Xã Vĩnh Thuỷ, Huyện Vĩnh Linh, Tỉnh Quảng Trị</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 shrink-0" size={18} />
                <span>(0233) 3 820 123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 shrink-0" size={18} />
                <span>thptbenhai@quangtri.edu.vn</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="text-primary-500 shrink-0" size={18} />
                <span>Thứ 2 - Thứ 7: 7:00 - 17:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 Trường THPT Bến Hải - Quảng Trị. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Sơ đồ trang web</a>
            <a href="#" className="hover:text-white">Liên hệ quản trị</a>
          </div>
        </div>
      </div>
    </footer>
  );
};