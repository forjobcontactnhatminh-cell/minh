import React, { useState } from 'react';
import { Search, Printer, Download, AlertCircle, HelpCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { StudentScoreProfile } from '../types';

const mockStudentData: StudentScoreProfile = {
  name: "Nguyễn Văn An",
  class: "12A1",
  sbd: "028472",
  ranking: "Giỏi",
  scores: [
    { subject: "Toán", score: 9.2, comment: "Tư duy logic tốt, cẩn thận hơn." },
    { subject: "Văn", score: 8.5, comment: "Bài viết giàu cảm xúc, lập luận chặt chẽ." },
    { subject: "Anh", score: 9.5, comment: "Xuất sắc. Vốn từ vựng phong phú." },
    { subject: "Lý", score: 8.0, comment: "Nắm vững cơ bản, cần rèn bài tập nâng cao." },
    { subject: "Hóa", score: 8.2, comment: "Có tiến bộ rõ rệt so với đầu kỳ." },
  ]
};

export const ScoreLookup: React.FC = () => {
  const [sbd, setSbd] = useState('');
  const [exam, setExam] = useState('');
  const [result, setResult] = useState<StudentScoreProfile | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sbd || !exam) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResult(mockStudentData);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-8 flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">Tra cứu điểm thi</h1>
            <p className="text-slate-500">Hệ thống tra cứu điểm chính thức. Nhập thông tin để xem kết quả chi tiết.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 text-sm font-bold hover:bg-slate-50 transition-colors">
            <HelpCircle size={18} />
            Hướng dẫn
          </button>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-5 space-y-2">
              <label className="text-sm font-bold text-slate-700">Số báo danh</label>
              <input 
                type="text" 
                value={sbd}
                onChange={(e) => setSbd(e.target.value)}
                placeholder="VD: 028472" 
                className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              />
            </div>
            <div className="md:col-span-4 space-y-2">
              <label className="text-sm font-bold text-slate-700">Kỳ thi</label>
              <div className="relative">
                <select 
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Chọn kỳ thi...</option>
                  <option value="hk1">Học kỳ I - 2023-2024</option>
                  <option value="hk2">Học kỳ II - 2023-2024</option>
                  <option value="thpt">Thi thử THPT QG</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>
            <div className="md:col-span-3">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full h-12 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-200 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Search size={20} />
                    Tra cứu
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {result && (
          <div className="flex flex-col gap-6 animate-fade-in-up">
            
            {/* Student Info & Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-wrap gap-6 text-sm">
                <div className="flex gap-2">
                  <span className="text-slate-500">Họ và tên:</span>
                  <span className="font-bold text-slate-900">{result.name}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-slate-500">Lớp:</span>
                  <span className="font-bold text-slate-900">{result.class}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-slate-500">SBD:</span>
                  <span className="font-bold text-primary-600">{result.sbd}</span>
                </div>
                <div className="flex gap-2 ml-auto">
                  <span className="text-slate-500">Xếp loại:</span>
                  <span className="font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100">{result.ranking}</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                      <th className="p-4 font-semibold">Môn học</th>
                      <th className="p-4 font-semibold text-center w-24">Điểm số</th>
                      <th className="p-4 font-semibold">Nhận xét</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-sm">
                    {result.scores.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-medium text-slate-900">{item.subject}</td>
                        <td className="p-4 text-center font-bold text-primary-600 text-base">{item.score}</td>
                        <td className="p-4 text-slate-600 italic">{item.comment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-sm transition-colors">
                  <Printer size={16} />
                  In kết quả
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-sm transition-colors">
                  <Download size={16} />
                  Tải PDF
                </button>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Biểu đồ điểm số</h3>
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.scores} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[0, 10]} />
                    <Tooltip 
                      cursor={{fill: '#f1f5f9'}}
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    />
                    <Bar dataKey="score" radius={[4, 4, 0, 0]} barSize={40}>
                      {result.scores.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.score >= 8 ? '#1313ec' : '#8181ff'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}

        {/* Notices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 flex flex-col gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary-600">
              <AlertCircle size={20} />
            </div>
            <h4 className="text-slate-900 font-bold text-lg">Lưu ý quan trọng</h4>
            <p className="text-slate-600 text-sm">
              Mọi thắc mắc về điểm số, học sinh vui lòng liên hệ trực tiếp với giáo viên chủ nhiệm hoặc phòng đào tạo trong vòng 3 ngày.
            </p>
          </div>
          <div className="bg-purple-50 rounded-xl p-6 border border-purple-100 flex flex-col gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <HelpCircle size={20} />
            </div>
            <h4 className="text-slate-900 font-bold text-lg">Hỗ trợ kỹ thuật</h4>
            <p className="text-slate-600 text-sm">
              Nếu gặp lỗi không tìm thấy dữ liệu, vui lòng liên hệ bộ phận IT qua email: <span className="font-semibold text-purple-700">support@thptbenhai.edu.vn</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
