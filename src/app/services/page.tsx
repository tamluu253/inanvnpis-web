import React from 'react';
import Link from 'next/link';
import { ArrowRight, Wrench, Layers, Printer, Palette, Cpu, ShieldCheck, Globe } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: 'https://www.inanvnpis.com/services',
  },
  title: 'Dịch Vụ Gia Công In Ấn, Pha Màu Pantone & Bảo Trì Máy In | INANVNPIS.COM',
  description:
    'Hệ sinh thái dịch vụ xưởng in gia công INANVNPIS: gia công in tampon, in lụa bao bì, in QR Code biến đổi, in FDI khu vực Đông Dương, pha màu Pantone, sửa chữa và cho thuê máy in.',
};

const servicesList = [
  {
    title: 'Dịch Vụ In Ấn Gia Công Trọn Gói Theo Yêu Cầu',
    desc: 'Nhận in gia công logo, ký hiệu kỹ thuật, thông số lên linh kiện nhựa ABS/PP/PE, kim loại, nắp chai, ly nhựa công suất 50.000+ sản phẩm/ngày.',
    href: '/dich-vu-in-gia-cong',
    badge: 'XƯỞNG IN TP.HCM',
    icon: Printer,
  },
  {
    title: 'Gia Công In Lụa Công Nghiệp & Bao Bì',
    desc: 'In lụa phẳng chân không và in lụa tròn 360 độ cho chai lọ mỹ phẩm, túi giấy, hộp giấy, thùng sơn và mạch điện tử PCB.',
    href: '/services/screen-printing-service',
    badge: 'IN LỤA PHẲNG & TRÒN',
    icon: Layers,
  },
  {
    title: 'Gia Công In Ấn Cho Doanh Nghiệp FDI (Vietnam • Cambodia • Laos)',
    desc: 'Đáp ứng tiêu chuẩn xuất khẩu RoHS, REACH, ZDHC Level 3, kiểm định độ bám dính ASTM D3359 và xuất hóa đơn VAT/hợp đồng gia công B2B.',
    href: '/indochina-fdi-printing',
    badge: 'FDI CONTRACT PRINTING',
    icon: Globe,
  },
  {
    title: 'Quản Trị Màu Sắc & Pha Màu Mực Chuẩn Pantone',
    desc: 'Đo màu bằng máy quang phổ, tạo ICC Profile và pha màu mực chuẩn Pantone từ 100g với độ lệch màu Delta E < 2.',
    href: '/services/color-management',
    badge: 'CHUẨN MÀU PANTONE',
    icon: Palette,
  },
  {
    title: 'Cho Thuê Máy In Công Nghiệp (CIJ / TIJ / Pad / UV)',
    desc: 'Mô hình thuê máy theo tháng/quý/năm không cần vốn đầu tư ban đầu, bao trọn bảo trì và vật tư thay thế.',
    href: '/services/machine-rental',
    badge: 'TIẾT KIỆM CAPEX',
    icon: ShieldCheck,
  },
  {
    title: 'Sửa Chữa & Bảo Trì Máy In Công Nghiệp',
    desc: 'Sửa chữa nhanh máy in phun Date CIJ (Videojet, Domino, Linx, Hitachi), máy in Pad và máy in Lụa tận nhà máy.',
    href: '/services/machine-repair',
    badge: 'KỸ THUẬT 24/7',
    icon: Wrench,
  },
  {
    title: 'Gia Công In KTS, Tem Nhãn & Mã QR Biến Đổi',
    desc: 'In mã QR định danh duy nhất, số serial chống giả và kiểm phẩm tự động bằng Camera Vision trên dây chuyền.',
    href: '/in-ky-thuat-so',
    badge: 'IN KTS & QR CODE',
    icon: Cpu,
  },
];

export default function ServicesHubPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans pt-24 pb-20">
      <section className="bg-slate-900 text-white py-20 mb-14">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider border border-cyan-500/30 mb-5">
            INANVNPIS.COM — Xưởng In Gia Công B2B
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-5">
            Dịch Vụ Gia Công In Ấn &amp; Kỹ Thuật Xưởng In
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Giải pháp gia công in tampon, in lụa, in kỹ thuật số và dịch vụ kỹ thuật máy in trọn gói — hỗ trợ in mẫu thử miễn phí trong 24 giờ.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {servicesList.map((svc) => {
            const Icon = svc.icon;
            return (
              <Link
                key={svc.href}
                href={svc.href}
                className="group bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-cyan-300 transition-all flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-extrabold text-cyan-800 bg-cyan-50 px-3 py-1 rounded-full">
                    {svc.badge}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-cyan-700 transition-colors mb-3">
                  {svc.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                  {svc.desc}
                </p>
                <span className="inline-flex items-center text-cyan-700 font-bold text-sm mt-auto">
                  Xem chi tiết dịch vụ <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
            Nhận Báo Giá Gia Công &amp; Test Mẫu Miễn Phí Tại Xưởng
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-6">
            Hotline In Tampon &amp; KTS: 0901 836 344 (Mr. Tâm) | Hotline In Lụa Gia Công: 0901 826 344 (Mr. Giang).
          </p>
          <Link href="/contact" className="inline-flex items-center px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors">
            Gửi Yêu Cầu Báo Giá Ngay <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </main>
  );
}
