import React from 'react';
import { 
  DollarSign, 
  Activity, 
  Leaf, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';

export default function BusinessFinanceSection() {
  const pilotExpenses = [
    { name: "Voucher dùng thử", amount: 10000000, percentage: 33.3, color: "bg-emerald-500" },
    { name: "Hạ tầng, server, database", amount: 10000000, percentage: 33.3, color: "bg-teal-500" },
    { name: "Marketing: booth, in ấn, khảo sát", amount: 5000000, percentage: 16.7, color: "bg-orange-500" },
    { name: "Thiết kế thương hiệu nhận diện", amount: 3000000, percentage: 10.0, color: "bg-amber-500" },
    { name: "Quỹ xử lí rủi ro, hoàn tiền", amount: 2000000, percentage: 6.7, color: "bg-rose-500" },
  ];

  const totalPilotCost = 30000000;

  return (
    <section id="business-finance" className="py-24 bg-slate-950 border-t border-slate-800/40 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.02] blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">Vận hành & Phát triển</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Mô hình kinh doanh & kế hoạch tài chính
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            GreenBite AI bắt đầu bằng pilot chi phí thấp để kiểm chứng nhu cầu thật, sau đó tạo doanh thu từ hoa hồng đơn hàng, gói dashboard cho quán, Green Partner và các chiến dịch bữa ăn xanh.
          </p>
        </div>

        {/* 3 CHỈ SỐ NỔI BẬT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-slate-900/40 border border-slate-850 p-8 rounded-3xl text-left space-y-3 shadow-xl hover:border-slate-800 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-2">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Chi phí pilot 3 tháng</span>
            <div className="text-2xl sm:text-3xl font-black text-white">30.000.000đ</div>
            <p className="text-xs text-slate-400">Ngân sách tối giản nhằm kiểm chứng mô hình ở quy mô nhỏ trước khi nhân rộng.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-850 p-8 rounded-3xl text-left space-y-3 shadow-xl hover:border-slate-800 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-2">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Hoa hồng mỗi đơn thành công</span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">5% - 10%</div>
            <p className="text-xs text-slate-400">Mức phí thu trên mỗi đơn giải cứu thành công sau khi quán đối tác thấy rõ hiệu quả.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-850 p-8 rounded-3xl text-left space-y-3 shadow-xl hover:border-slate-800 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Gói Dashboard cho quán</span>
            <div className="text-2xl sm:text-3xl font-black text-white font-mono">99k - 199k<span className="text-xs font-normal text-slate-500">/tháng</span></div>
            <p className="text-xs text-slate-400">Phí dịch vụ hàng tháng để quán xem thống kê chi tiết lượng dư thừa và hành vi mua.</p>
          </div>
        </div>

        {/* BẢNG CHI PHÍ & MÔ HÌNH DOANH THU */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* CỘT TRÁI: MÔ HÌNH DOANH THU */}
          <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-between">
            <div className="grid sm:grid-cols-2 gap-4 h-full">
              
              {/* Card 1 */}
              <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-3xl space-y-3 hover:border-slate-800 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">1. Hoa hồng đơn hàng</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Nền tảng thu 5–10% trên mỗi đơn thành công sau khi quán thấy hiệu quả thực tế và tin tưởng hệ thống.
                  </p>
                </div>
                <div className="bg-slate-950 border border-slate-900 p-2.5 rounded-xl font-mono text-[10px] text-emerald-400 mt-2">
                  Ví dụ: Đơn 25.000đ, hoa hồng 8% = 2.000đ/đơn.
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-3xl space-y-3 hover:border-slate-800 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Activity className="w-4 h-4 text-teal-400" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">2. Gói dashboard cho quán</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Quán trả phí tháng để xem thống kê món hay dư, doanh thu thu hồi, khung giờ bán hiệu quả và tỷ lệ no-show.
                  </p>
                </div>
                <div className="flex justify-between gap-2 text-[9px] font-bold mt-2">
                  <span className="flex-1 bg-slate-950 border border-slate-900 px-2 py-1.5 rounded-lg text-white text-center">Partner: 99k/tháng</span>
                  <span className="flex-1 bg-emerald-950/20 border border-emerald-900/40 px-2 py-1.5 rounded-lg text-emerald-400 text-center">Smart: 199k/tháng</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-3xl space-y-3 hover:border-slate-800 transition-all duration-300">
                <div className="flex items-center space-x-2">
                  <Leaf className="w-4 h-4 text-emerald-400" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">3. Green Partner</h4>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Hỗ trợ quán bằng poster QR, hướng dẫn đăng món, báo cáo hiệu quả và truyền thông quảng bá thương hiệu quán giảm lãng phí đến sinh viên.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-3xl space-y-3 hover:border-slate-800 transition-all duration-300">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-teal-400" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">4. Tài trợ bữa ăn xanh</h4>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  CLB, doanh nghiệp hoặc đối tác tài trợ voucher, đổi lại dashboard tác động và chiến dịch truyền thông xanh trong học đường.
                </p>
              </div>

            </div>
          </div>

          {/* CỘT PHẢI: CHI PHÍ PILOT BREAKDOWN */}
          <div className="lg:col-span-5 bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-3xl text-left flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center space-x-2 border-b border-slate-900 pb-4 mb-6">
                <DollarSign className="w-5 h-5 text-orange-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Chi phí Pilot 3 tháng</h3>
              </div>

              <div className="space-y-4">
                {pilotExpenses.map((exp, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400 truncate max-w-[70%]">{exp.name}</span>
                      <span className="text-white font-mono font-bold">{exp.amount.toLocaleString('vi-VN')}đ</span>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                      <div className={`h-full ${exp.color} transition-all duration-350`} style={{ width: `${exp.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-900/60 flex justify-between items-center text-xs">
              <span className="font-extrabold text-white uppercase tracking-wider">Tổng chi phí pilot:</span>
              <span className="text-lg font-black text-orange-400 font-mono">{totalPilotCost.toLocaleString('vi-VN')}đ</span>
            </div>
          </div>

        </div>

        {/* THÔNG ĐIỆP KẾT LUẬN */}
        <div className="bg-emerald-950/10 border border-emerald-900/30 rounded-3xl p-5 text-left flex items-start space-x-3.5">
          <AlertCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-bold">
              "GreenBite AI không bắt đầu bằng mô hình tài chính lớn, mà bắt đầu bằng pilot nhỏ, chi phí thấp và đo lường bằng dữ liệu thật: số đơn hoàn tất, doanh thu quán thu hồi, tỷ lệ no-show và số phần ăn được cứu."
            </p>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mt-1">
              * Lưu ý: Các số liệu tài chính trên là kế hoạch phát triển và vận hành thực tế sau giai đoạn pilot thử nghiệm.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
