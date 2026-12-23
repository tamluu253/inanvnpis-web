import React from 'react';
import Link from 'next/link';
import { ArrowRight, Printer, Layers, Zap, QrCode, Cpu, Package } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: 'https://www.inanvnpis.com/solutions',
  },
  title: 'Giải Pháp In Ấn Gia Công & Công Nghệ In Công Nghiệp | INANVNPIS.COM',
  description:
    'Khám phá các giải pháp in ấn gia công chuyên sâu tại INANVNPIS: In Tampon (Pad Printing), In Lụa bao bì & chai lọ, In UV Single Pass, In Dữ Liệu Biến Đổi QR Code và In Date CIJ/TIJ.',
};

const solutionsList = [
  {
    title: 'Giải Pháp In Tampon (Pad Printing)',
    desc: 'In sắc nét trên bề mặt cong, lồi lõm, đa chất liệu: ly nhựa, tô chén, nắp chai, linh kiện điện tử, thiết bị y tế và mác cổ áo Tagless.',
    href: '/solutions/pad-printing',
    extraHref: '/in-tampon',
    extraLabel: 'Gia công In Tampon',
    icon: Printer,
  },
  {
    title: 'Giải Pháp In Lụa Bao Bì & Chai Lọ (Screen Printing)',
    desc: 'In lụa phẳng và in lụa tròn 360 độ cho hộp giấy, túi giấy, chai lọ thủy tinh mỹ phẩm, thùng sơn và mạch điện tử PCB.',
    href: '/solutions/screen-printing',
    extraHref: '/in-lua',
    extraLabel: 'Gia công In Lụa',
    icon: Layers,
  },
  {
    title: 'Giải Pháp In UV Single Pass Bao Bì',
    desc: 'In phun UV tốc độ cao 1 lượt cho thùng carton, túi màng mềm, ly giấy và thẻ nhựa với chất lượng ảnh sắc nét.',
    href: '/solutions/uv-single-pass-printing',
    extraHref: '/products/uv-printers',
    extraLabel: 'Xem máy in UV',
    icon: Zap,
  },
  {
    title: 'Giải Pháp In Dữ Liệu Biến Đổi & QR Code',
    desc: 'In mã QR chống giả, mã định danh duy nhất, barcode 2D và tích hợp camera kiểm phẩm online loại bỏ mã lỗi 100%.',
    href: '/solutions/variable-data-printing',
    extraHref: '/in-ky-thuat-so',
    extraLabel: 'Gia công In KTS',
    icon: QrCode,
  },
  {
    title: 'Giải Pháp In Date & Mã Hóa Công Nghiệp (CIJ / TIJ)',
    desc: 'Mực in phun date code, số lô, hạn sử dụng bám dính siêu cường trên nhựa PP/PE, kim loại, kính ướt lạnh và vỏ trứng.',
    href: '/solutions/industrial-coding',
    extraHref: '/products/cij-ink',
    extraLabel: 'Xem Mực CIJ',
    icon: Cpu,
  },
  {
    title: 'Siêu Thị Vật Tư & Mực In Công Nghiệp',
    desc: 'Đầy đủ cục silicon in tampon, bản thép cliché, cốc mực kín, khung lụa, dao gạt PU và mực in bám dính nhựa khó đạt chuẩn RoHS.',
    href: '/products/consumables',
    extraHref: '/products/special-inks',
    extraLabel: 'Xem Mực Đặc Biệt',
    icon: Package,
  },
];

export default function SolutionsHubPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans pt-24 pb-20">
      <section className="bg-slate-900 text-white py-20 mb-14">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider border border-cyan-500/30 mb-5">
            INANVNPIS Industrial Solutions
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-5">
            Giải Pháp Công Nghệ In Ấn Gia Công Toàn Diện
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Lựa chọn đúng công nghệ in cho từng bề mặt vật liệu giúp tối ưu đơn giá gia công, đảm bảo độ bám dính chuẩn xuất khẩu và tiến độ dây chuyền.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {solutionsList.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.href}
                className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-cyan-300 transition-all flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-3">
                  <Link href={sol.href} className="hover:text-cyan-700 transition-colors">
                    {sol.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                  {sol.desc}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                  <Link href={sol.href} className="inline-flex items-center text-cyan-700 font-bold text-sm hover:text-cyan-800">
                    Chi tiết giải pháp <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                  <Link href={sol.extraHref} className="text-xs font-semibold text-slate-500 hover:text-cyan-700">
                    {sol.extraLabel}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
