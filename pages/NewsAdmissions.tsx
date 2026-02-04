import React from 'react';
import { Calendar, Eye, Download, Search, CheckCircle, Clock } from 'lucide-react';
import { NewsItem } from '../types';

const newsData: NewsItem[] = [
  {
    id: 1,
    category: "Hoạt động chung",
    title: "Lễ khai giảng năm học mới 2023-2024 tràn đầy hứng khởi",
    excerpt: "Sáng ngày 5/9, trường THPT Bến Hải long trọng tổ chức lễ khai giảng, chào đón hơn 500 học sinh khối 10 gia nhập mái nhà chung.",
    date: "05/09/2023",
    views: 1200,
    imageUrl: "https://scontent.fdad1-4.fna.fbcdn.net/v/t39.30808-6/540908941_1598006494505769_6921745521914566324_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHFZqyea1jOOlPt0H00V3uh4MLIGp7kQW_gwsganuRBb3lEQPKid8lPQXla-2ImmwdCGpXONUF8eG9myCwOLH3v&_nc_ohc=0qrjBQ6P0rMQ7kNvwGQrdw_&_nc_oc=AdmvEqvIBqWO50m5ETEtbaIvI3XPKNquotfi-86rnVEHHuo0EQP6Ccbwvwam-Z2KcuPivt-mk2_Ke8aeH5djNSMK&_nc_zt=23&_nc_ht=scontent.fdad1-4.fna&_nc_gid=sytcDbZOGFBEC-i7hf1M-g&oh=00_AfuPitEz8ezkF7Wu2VcSqMsLt2fNKRceUz3VB-PWHYaVgg&oe=69885139"
  },
  {
    id: 2,
    category: "Chuyên môn",
    title: "Hội thi Giáo viên dạy giỏi cấp trường đạt kết quả cao",
    excerpt: "Tổng kết hội thi với nhiều tiết dạy đổi mới sáng tạo, ứng dụng công nghệ thông tin hiệu quả vào giảng dạy, nâng cao chất lượng giáo dục.",
    date: "20/10/2023",
    views: 850,
    imageUrl: "https://scontent.fdad1-3.fna.fbcdn.net/v/t39.30808-6/617598328_1711284989844585_2236949027017062109_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHzi3UbwjU1X83DkEDUvlAz-nZhNBGsdZP6dmE0Eax1k4_BMdSswDgDksdHJIsH9rWInFSQ1QGEJrwzw87cCCtl&_nc_ohc=epu6wS-YbrQQ7kNvwFp1Ajn&_nc_oc=AdnDYYJ_bh5O1LgwsMzoE-zB0Syl4NiqizMIrP3AU3PxKSRXPMSsetLg7jw5shcnyVb-yge56Xhl820BNGL_xDVr&_nc_zt=23&_nc_ht=scontent.fdad1-3.fna&_nc_gid=zNTfYOPemXmDbejseBJNHw&oh=00_AftfKVecxiIgWwVlgkG-Z-V5bGDf8iDaznzgV7mivyKsbw&oe=69885CBC"
  },
  {
    id: 3,
    category: "Ngoại khóa",
    title: "Giải bóng đá học sinh chào mừng ngày Nhà giáo Việt Nam",
    excerpt: "Sôi nổi các trận đấu vòng loại giải bóng đá nam khối 11 và 12, tinh thần thể thao đoàn kết và trung thực.",
    date: "15/11/2023",
    views: 2100,
    imageUrl: "https://thptbenhai.quangtri.edu.vn/publish/thumbnail/40217/400x267xdefault/upload/40217/20180118/26220179_935853826584512_4862845879257553154_n.jpg"
  },
  {
    id: 4,
    category: "Học tập",
    title: "Hoạt động trải nghiệm",
    excerpt: "Cùng thăm các chú bộ đội.",
    date: "01/12/2023",
    views: 5300,
    imageUrl: "https://thptbenhai.quangtri.edu.vn/publish/thumbnail/40217/400x267xdefault/upload/40217/fck/anhthuy1976/g%E1%BA%A5p%20n%E1%BB%99i%20v%E1%BB%A5%201.jpg"
  },
];

const admissionResults = [
  { name: "Nguyễn Văn An", score: 28.5, status: "Đỗ" },
  { name: "Trần Thị Bình", score: 27.0, status: "Đỗ" },
  { name: "Lê Hoàng Cúc", score: 26.5, status: "Đỗ" },
  { name: "Phạm Minh Đức", score: 25.0, status: "Trượt" },
  { name: "Đỗ Quang Vinh", score: 29.0, status: "Đỗ" },
];

export const NewsAdmissions: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Tin tức & Tuyển sinh</h1>
          <p className="text-lg text-slate-500 max-w-3xl">
            Cập nhật các hoạt động giáo dục nổi bật và thông tin tuyển sinh mới nhất từ nhà trường THPT Bến Hải.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Content: News */}
          <div className="flex-1 space-y-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">Tin tức mới nhất</h2>
              <a href="#" className="text-primary-600 font-medium hover:underline text-sm">Xem tất cả</a>
            </div>

            <div className="space-y-8">
              {newsData.map((news) => (
                <article key={news.id} className="group flex flex-col sm:flex-row gap-6 items-start bg-white p-4 rounded-xl border border-slate-100 hover:border-primary-100 hover:shadow-lg transition-all">
                  <div className="w-full sm:w-56 aspect-[4/3] rounded-lg overflow-hidden shrink-0 relative">
                    <img 
                      src={news.imageUrl} 
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                  </div>
                  <div className="flex flex-col gap-2 flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-600">{news.category}</span>
                    <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-primary-600 transition-colors cursor-pointer">
                      {news.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2">{news.excerpt}</p>
                    <div className="flex items-center gap-4 mt-auto pt-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{news.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye size={14} />
                        <span>{news.views} lượt xem</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            
            <div className="flex justify-center pt-6">
              <button className="px-6 py-3 rounded-full border border-slate-200 bg-white text-slate-600 font-medium hover:bg-slate-50 transition-colors">
                Xem thêm tin cũ
              </button>
            </div>
          </div>

          {/* Sidebar: Admissions */}
          <div className="w-full lg:w-96 shrink-0 flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                  <Search size={24} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Tra cứu Tuyển sinh</h2>
              </div>

              <form className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Năm học</label>
                  <select className="w-full h-11 px-3 rounded-lg border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all">
                    <option>2023 - 2024</option>
                    <option>2022 - 2023</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Khối lớp</label>
                  <div className="flex gap-2">
                    {['Lớp 10', 'Lớp 11', 'Lớp 12'].map((label, idx) => (
                      <label key={idx} className="flex-1 cursor-pointer">
                        <input type="radio" name="grade" className="peer sr-only" defaultChecked={idx === 0} />
                        <div className="h-10 flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 text-sm font-medium transition-all peer-checked:bg-primary-600 peer-checked:text-white peer-checked:border-primary-600">
                          {label}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Họ và tên hoặc SBD</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Nhập tên học sinh..."
                      className="w-full h-11 pl-10 pr-4 rounded-lg border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>

                <button type="button" className="w-full h-11 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg transition-colors shadow-md">
                  Tra cứu ngay
                </button>
              </form>

              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">Kết quả mới nhất</h3>
                  <a href="#" className="text-xs text-primary-600 font-medium hover:underline">Xem tất cả</a>
                </div>
                <div className="overflow-hidden rounded-lg border border-slate-200">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-100 text-slate-600 font-semibold">
                      <tr>
                        <th className="px-4 py-2">Họ tên</th>
                        <th className="px-4 py-2">Điểm</th>
                        <th className="px-4 py-2 text-right">TT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {admissionResults.map((res, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-medium text-slate-900">{res.name}</td>
                          <td className="px-4 py-3 text-slate-600">{res.score}</td>
                          <td className="px-4 py-3 text-right">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              res.status === 'Đỗ' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {res.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg flex gap-3 items-start border border-blue-100">
                  <CheckCircle className="text-primary-600 mt-0.5 shrink-0" size={16} />
                  <p className="text-xs text-slate-600">
                    Học sinh trúng tuyển vui lòng nhập học trước ngày <span className="font-bold text-slate-900">15/08/2023</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-primary-600 text-white rounded-xl p-6 relative overflow-hidden shadow-lg">
              <div className="absolute -right-6 -bottom-6 opacity-20 text-white">
                <Download size={140} />
              </div>
              <h3 className="text-lg font-bold mb-4 relative z-10">Tài liệu Tuyển sinh</h3>
              <ul className="flex flex-col gap-3 relative z-10 text-sm">
                {['Mẫu đơn đăng ký tuyển sinh', 'Hướng dẫn hồ sơ nhập học', 'Quy định về học phí'].map((doc, i) => (
                  <li key={i}>
                    <a href="#" className="flex items-center gap-2 hover:underline hover:text-primary-100">
                      <Download size={16} />
                      <span>{doc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
