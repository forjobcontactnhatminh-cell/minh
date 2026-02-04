import React from 'react';
import { ArrowRight, Calendar, Trophy, Users, BookOpen, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Student } from '../types';

const featuredStudents: Student[] = [
  {
    name: "Nguyễn Thị Lan Anh",
    university: "Đại học Kinh Tế Quốc Dân",
    achievement: "28.5 điểm khối D",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop"
  },
  {
    name: "Trần Văn Minh",
    university: "Học viện Kỹ thuật Quân sự",
    achievement: "Giải Nhì HSG Toán Tỉnh",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
  },
  {
    name: "Lê Thanh Hương",
    university: "Đại học Sư phạm Huế",
    achievement: "Thủ khoa trường 2023",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
  },
  {
    name: "Hoàng Đức Mạnh",
    university: "Đại học Bách Khoa Đà Nẵng",
    achievement: "29 điểm khối A",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
  }
];

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url('https://thptbenhai.quangtri.edu.vn/upload/40217/fck/hoanghuyen2208/z7486773538470_09d782758b0a35ff75c6e689bf305e43.jpg')` 
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/80"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest mb-4">
            Vĩnh Linh - Quảng Trị
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black text-white leading-tight drop-shadow-xl">
            TRƯỜNG THPT <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-200">BẾN HẢI</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto font-light leading-relaxed">
            Phát huy truyền thống hiếu học trên mảnh đất lũy thép anh hùng. Nơi khơi nguồn tri thức, rèn luyện nhân cách cho thế hệ tương lai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/news" className="group flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-primary-900/30">
              Tin tức & Sự kiện
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/scores" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold transition-all">
              Tra cứu điểm thi
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 to-blue-400 rounded-2xl opacity-20 group-hover:opacity-30 blur-xl transition duration-500"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
                <img 
                  src="https://thptbenhai.quangtri.edu.vn/upload/40217/fck/files/14484580_1602311320072226_1766066519062045855_n.jpg" 
                  alt="Tập thể sư phạm nhà trường" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                  <p className="font-bold text-lg">Tập thể Hội đồng Sư phạm</p>
                  <p className="text-sm opacity-80">Đoàn kết - Kỷ cương - Tình thương - Trách nhiệm</p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-12 h-1 bg-primary-600 rounded-full"></span>
                <span className="text-primary-600 font-bold uppercase tracking-wider text-sm">Giới thiệu chung</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Vững bước truyền thống <br/> Tự hào tương lai
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed text-justify">
                Trường THPT Bến Hải đóng chân trên địa bàn xã Vĩnh Thủy, huyện Vĩnh Linh, tỉnh Quảng Trị. 
                Trải qua quá trình xây dựng và trưởng thành, nhà trường đã không ngừng lớn mạnh về quy mô và chất lượng giáo dục, 
                trở thành địa chỉ tin cậy của nhân dân địa phương. Với đội ngũ giáo viên tâm huyết, giàu kinh nghiệm, 
                nhà trường luôn chú trọng giáo dục toàn diện, rèn luyện kỹ năng sống cho học sinh.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="border-l-4 border-primary-100 pl-4">
                  <span className="block text-4xl font-black text-primary-600 mb-1">20+</span>
                  <span className="text-sm font-medium text-slate-500">Năm phát triển</span>
                </div>
                <div className="border-l-4 border-primary-100 pl-4">
                  <span className="block text-4xl font-black text-primary-600 mb-1">100%</span>
                  <span className="text-sm font-medium text-slate-500">Giáo viên đạt chuẩn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions & Students */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Gương mặt tiêu biểu</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Những bông hoa tươi thắm trong vườn hoa thành tích của trường THPT Bến Hải.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Students Grid */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Trophy className="text-yellow-500" />
                  Học sinh xuất sắc
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featuredStudents.map((student, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex items-start gap-4">
                    <img src={student.imageUrl} alt={student.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary-50" />
                    <div>
                      <h4 className="font-bold text-slate-900">{student.name}</h4>
                      <p className="text-primary-600 text-sm font-medium">{student.university}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-yellow-50 text-yellow-700 text-xs rounded font-medium border border-yellow-100">
                        {student.achievement}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline/News Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 h-full">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
                  <Calendar className="text-primary-600" />
                  Thông báo mới
                </h3>
                
                <div className="space-y-6">
                   <div className="flex gap-4 group cursor-pointer">
                     <div className="w-16 h-16 bg-slate-100 rounded-lg flex flex-col items-center justify-center shrink-0 border border-slate-200 group-hover:border-primary-200 transition-colors">
                        <span className="text-xs font-bold text-slate-500 uppercase">Tháng 5</span>
                        <span className="text-xl font-black text-primary-600">20</span>
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">Lễ Tổng kết năm học 2023 - 2024</h4>
                       <p className="text-xs text-slate-500 mt-1">Hội trường A</p>
                     </div>
                   </div>
                   
                   <div className="flex gap-4 group cursor-pointer">
                     <div className="w-16 h-16 bg-slate-100 rounded-lg flex flex-col items-center justify-center shrink-0 border border-slate-200 group-hover:border-primary-200 transition-colors">
                        <span className="text-xs font-bold text-slate-500 uppercase">Tháng 6</span>
                        <span className="text-xl font-black text-primary-600">02</span>
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">Kỳ thi Tốt nghiệp THPT 2024</h4>
                       <p className="text-xs text-slate-500 mt-1">Toàn trường</p>
                     </div>
                   </div>

                   <div className="flex gap-4 group cursor-pointer">
                     <div className="w-16 h-16 bg-slate-100 rounded-lg flex flex-col items-center justify-center shrink-0 border border-slate-200 group-hover:border-primary-200 transition-colors">
                        <span className="text-xs font-bold text-slate-500 uppercase">Tháng 6</span>
                        <span className="text-xl font-black text-primary-600">15</span>
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">Tuyển sinh vào lớp 10 năm học 2024-2025</h4>
                       <p className="text-xs text-slate-500 mt-1">Phòng Đào tạo</p>
                     </div>
                   </div>
                </div>

                <Link to="/news" className="mt-8 block w-full py-3 bg-slate-50 text-slate-600 font-bold rounded-lg text-center hover:bg-slate-100 transition-colors border border-slate-200">
                  Xem tất cả thông báo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Activities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-bold uppercase tracking-wider text-sm mb-2 block">Năng động & Sáng tạo</span>
            <h2 className="text-3xl font-bold text-slate-900">Hoạt động ngoại khóa</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[500px]">
             {/* Large Item */}
             <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://scontent.fdad2-1.fna.fbcdn.net/v/t39.30808-6/484904625_1470975287208891_5765650066203206781_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeG5BdVdosuaxWgKJWeiFg_K1mfv9VyR2lzWZ-_1XJHaXM9jPnS0rGcPThTZCmC7F7fmEUIu-r626VjZ1RvIhIaY&_nc_ohc=4tg_eFUNFq8Q7kNvwHTwm9c&_nc_oc=Adk3MLOy2d5O1K5MRV_BQBGZQo4daFB8ZdovKT0CC-_66OryM_wbh_pW2okSD-TOUg_pUAVpdGE5fjZBtziLeZr4&_nc_zt=23&_nc_ht=scontent.fdad2-1.fna&_nc_gid=fMo7AGt5NQKts_UcIps0IA&oh=00_AfvsWB171gNTsjs5SNr8c6OmrSWGiNDB-TdtwMT47uFKJw&oe=69886C23" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Volleyball" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-end p-6">
                 <div>
                   <span className="text-primary-300 text-sm font-bold uppercase tracking-wider">Thể thao</span>
                   <h3 className="text-white font-bold text-xl mt-1">Giải bóng chuyền truyền thống</h3>
                 </div>
               </div>
             </div>
             {/* Small Items */}
             <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://thptbenhai.quangtri.edu.vn/publish/thumbnail/40217/400x267xdefault/upload/40217/20210210/146366372_222582606173700_8640407652742308549_n_fea124b7fc.jpg" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Science" />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white font-bold text-sm">CLB STEM</span>
               </div>
             </div>
             <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2940&auto=format&fit=crop" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Library" />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white font-bold text-sm">Văn hóa đọc</span>
               </div>
             </div>
             {/* Wide Item */}
             <div className="col-span-2 row-span-1 relative rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://scontent.fdad1-2.fna.fbcdn.net/v/t39.30808-6/483099357_1469268680712885_5030944823155340225_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEN_p7Xb-mxvTsVy96Wfxd9Rz0cwsHi6DZHPRzCweLoNq27zg8FKMduQIPiOCrHnw0YhGxrlu-2ButW_8t1CWHy&_nc_ohc=CPMZcIKwKBgQ7kNvwH2WqjV&_nc_oc=AdmTE0owGd6MvCIMTNH6HFB1f_JjTlZ1LQNXiZDgnnGI19gIpGDYzPmPjlJaT0udeVuHCX71YcAstwrDdZ4-BwhO&_nc_zt=23&_nc_ht=scontent.fdad1-2.fna&_nc_gid=Ac4KgoYZ7nqQ4LKFRmrMPg&oh=00_Afs5fVl68ldXG4mUueSrRYImrIAhuiu2n5SeAktsYb4I_A&oe=6988793E" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Camping" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-end p-6">
                 <div>
                   <span className="text-primary-300 text-sm font-bold uppercase tracking-wider">Hội trại</span>
                   <h3 className="text-white font-bold text-lg mt-1">Hoạt động trải nghiệm hướng nghiệp</h3>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};