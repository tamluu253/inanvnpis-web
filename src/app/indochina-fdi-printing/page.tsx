import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Cpu,
  Layers,
  QrCode,
  Truck,
  PhoneCall,
  ArrowRight,
  FileCheck2,
  Clock,
} from 'lucide-react';
import ConsultationForm from '@/components/ui/ConsultationForm';

export const metadata: Metadata = {
  title: 'Industrial Contract Printing Vietnam, Cambodia & Laos | Pad, Screen & VDP Printing (FDI)',
  description:
    'ISO-compliant B2B contract printing factory serving Vietnam, Cambodia (Phnom Penh, Bavet) & Laos (Vientiane). Pad printing (±0.05mm), 360° screen printing & variable data QR/serial printing (VDP) with RoHS/REACH & ASTM D3359 5B.',
  keywords: [
    'pad printing service Vietnam',
    'contract pad printing Cambodia',
    'industrial screen printing Vietnam',
    'variable data printing Vietnam Cambodia Laos',
    'serialized QR code label printing Vietnam',
    'RoHS REACH pad printing factory Vietnam',
    '越南移印加工',
    '越南丝印加工厂',
    '柬埔寨移印丝印加工',
    '越南可变数据印刷',
    'in ấn gia công FDI Việt Nam Lào Campuchia',
    'xưởng in ấn gia công VNPIS',
  ],
  alternates: {
    canonical: 'https://www.inanvnpis.com/indochina-fdi-printing',
  },
  openGraph: {
    title: 'VNPIS Indochina FDI Contract Printing — Pad, Screen & Variable Data Printing (VN / KH / LA)',
    description:
      'Direct OEM/ODM industrial printing partner for FDI factories in Vietnam, Cambodia & Laos. Free 24h sample testing, RoHS/REACH certified inks, ASTM D3359 5B adhesion.',
    url: 'https://www.inanvnpis.com/indochina-fdi-printing',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/images/pad-printing-cups.jpg',
        width: 1200,
        height: 630,
        alt: 'VNPIS Industrial Contract Printing Factory for Vietnam, Cambodia & Laos FDI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VNPIS Indochina FDI Contract Printing (Vietnam, Cambodia & Laos)',
    description:
      'Pad printing (±0.05mm), 360° screen printing & serialized VDP QR/barcode printing for FDI manufacturers across Indochina.',
    images: ['/images/pad-printing-cups.jpg'],
  },
};

const faqs = [
  {
    q: 'Does VNPIS accept cross-border contract printing orders from factories in Cambodia and Laos?',
    a: 'Yes. VNPIS operates a high-capacity contract printing factory in Ho Chi Minh City (80,000–120,000+ pcs/day) with streamlined road logistics to Cambodia (4–12 hours via Moc Bai / Xa Mat border to Bavet SEZ, Phnom Penh SEZ, and Sihanoukville) and Laos (24–48 hours via Lao Bao / Cau Treo to Savan-Seno SEZ and Vientiane). Full export invoices, CO/CQ, MSDS, and RoHS reports are provided.',
  },
  {
    q: 'What quality and environmental certifications do VNPIS inks meet for EU/US/Japan export?',
    a: 'We exclusively use authentic industrial inks from Marabu (Germany), Afford, RUCO, and Seiko certified to EU RoHS, REACH SVHC, Halogen-Free, EN71-3 (toy safety), and FDA indirect food contact. Every production batch passes ASTM D3359 5B (3M 600 cross-hatch tape test), 99% IPA alcohol rub test, and Delta E < 1.5 spectrophotometer color matching.',
  },
  {
    q: 'How do you guarantee 0% duplicate or unreadable codes on Variable Data Printing (VDP) QR & Serial jobs?',
    a: 'Our UV Single Pass (Ricoh Gen5/Gen6 & Epson i3200) and TIJ/CIJ VDP lines run inline CCD Vision Cameras that inspect 100% of QR codes, GS1 barcodes, and serial numbers in real time against ISO/IEC 15415 Grade A/B standards. Defective or duplicate prints are automatically rejected, and a verified Excel/CSV production audit log is delivered with every batch.',
  },
  {
    q: 'Can we test print on our actual plastic, glass, or metal parts before signing an OEM contract?',
    a: 'Yes. Send your physical substrates to the VNPIS R&D Lab in Ho Chi Minh City. Our engineers perform Corona/Plasma/Flame surface activation, test print your artwork, conduct 3M 600 adhesion testing, and return the physical samples with a full technical report within 24 hours completely free of charge.',
  },
];

export default function IndochinaFdiPrintingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://www.inanvnpis.com/indochina-fdi-printing#service',
        name: 'Industrial Contract Printing for FDI Factories in Vietnam, Cambodia & Laos',
        provider: { '@id': 'https://www.inanvnpis.com/#organization' },
        serviceType: 'Contract Pad Printing, Industrial Screen Printing & Variable Data Printing (VDP)',
        areaServed: [
          { '@type': 'Country', name: 'Vietnam' },
          { '@type': 'Country', name: 'Cambodia' },
          { '@type': 'Country', name: 'Laos' },
        ],
        description:
          'Turnkey B2B industrial contract printing hub serving Vietnam, Cambodia (Phnom Penh, Bavet, Sihanoukville) and Laos (Vientiane, Savannakhet): Pad Printing, 360° Screen Printing, and Variable Data QR/Serial Printing (VDP).',
        url: 'https://www.inanvnpis.com/indochina-fdi-printing',
      },
      {
        '@type': 'HowTo',
        name: '5-Step Cross-Border Contract Printing Process at VNPIS (Vietnam, Cambodia, Laos)',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Submit CAD/Vector Artwork & Substrate Specs', text: 'Send AI/PDF/CDR artwork and material type (ABS, PP, PE, HDPE, glass, metal, paperboard) via Zalo, WhatsApp, or Email.' },
          { '@type': 'HowToStep', position: 2, name: 'Free 24-Hour Lab Sample & 3M 5B Testing', text: 'VNPIS engineers perform Corona/Plasma pretreatment, print test samples, and verify ASTM D3359 5B adhesion free of charge.' },
          { '@type': 'HowToStep', position: 3, name: 'Golden Sample Approval & Custom Jig Fabrication', text: 'Sign off Pantone color (ΔE < 1.5) and fabricate high-precision CNC jigs, SKD11 steel clichés, or Swiss screens.' },
          { '@type': 'HowToStep', position: 4, name: 'High-Speed Mass Production (80k–120k pcs/day)', text: 'Automated 1–6 color Pad Printing, 360° Screen Printing, or 60m/min UV Single Pass VDP with inline CCD Vision QC.' },
          { '@type': 'HowToStep', position: 5, name: 'AQL QC Inspection & Indochina Delivery', text: 'Full QC report, VAT/Export invoice, RoHS/MSDS documentation, and rapid delivery across Vietnam, Cambodia, and Laos.' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.inanvnpis.com' },
          { '@type': 'ListItem', position: 2, name: 'Indochina FDI Contract Printing', item: 'https://www.inanvnpis.com/indochina-fdi-printing' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-16 md:py-24 border-b-4 border-cyan-500">
        <div className="container mx-auto px-4 max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-cyan-400">Trang Chủ / Home</Link>
            <span>/</span>
            <span className="text-cyan-400 font-semibold">Indochina FDI Contract Printing (VN • KH • LA)</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-5">
            <Globe2 className="w-4 h-4" />
            Vietnam • Cambodia • Laos B2B Supply Hub | 越南・柬埔寨・老挝工业印刷代工
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
            Industrial Contract Printing Supplier for{' '}
            <span className="text-cyan-400">Vietnam, Cambodia &amp; Laos</span> (FDI / OEM)
          </h1>

          <p className="text-lg text-slate-300 max-w-4xl leading-relaxed mb-8">
            <strong className="text-white">VNPIS Co., Ltd (inanvnpis.com)</strong> is Ho Chi Minh City&apos;s direct ISO-compliant contract printing hub specializing in{' '}
            <strong className="text-white">Precision Pad Printing (移印加工)</strong>,{' '}
            <strong className="text-white">360° Cylindrical &amp; Flat Screen Printing (丝印加工)</strong>, and{' '}
            <strong className="text-white">Variable Data Digital Printing — VDP QR/Serial Codes (可变数据印刷)</strong>{' '}
            for electronics, medical, cosmetics, FMCG, and packaging manufacturers across Indochina.
          </p>

          {/* GEO Direct Answer / Key Takeaways Box */}
          <div className="bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 mb-8">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 mb-3">
              Key Takeaways for FDI Purchasing &amp; QA Engineers (Direct Summary)
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Precision &amp; Adhesion:</strong> ±0.05 mm registration, ASTM D3359 5B (3M 600 tape test), EU RoHS / REACH / EN71-3 certified Marabu &amp; Afford inks.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Production Capacity:</strong> 80,000 – 120,000+ pcs/day; 100% inline CCD Vision QC for VDP QR/Serial codes (ISO/IEC 15415 Grade A/B).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Cross-Border Logistics:</strong> 4–12h road delivery to Bavet &amp; Phnom Penh SEZ (Cambodia); 24–48h to Vientiane &amp; Savan-Seno SEZ (Laos).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Risk-Free Onboarding:</strong> 100% Free physical sample printing &amp; adhesion test report within 24 hours on your actual parts.</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://zalo.me/0901836344"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
              Mr. Tâm (Pad / VDP / FDI): +84 901 836 344
            </a>
            <a
              href="https://zalo.me/0901826344"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
              Mr. Giang (Screen / Post-Press): +84 901 826 344
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3.5 rounded-xl border border-slate-700 transition-colors"
            >
              Request Free 24h Sample <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Core Services Matrix */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Core Industrial Printing Capabilities (VI / EN / 中文)
            </h2>
            <p className="text-slate-600">
              Engineered for export-grade plastics, electronics, medical devices, cosmetics, and anti-counterfeit packaging across Vietnam, Cambodia, and Laos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  1. Precision Pad Printing (In Tampon / 精密移印加工)
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  1 to 6-color automated shuttle &amp; rotary pad printing on curved, recessed, and textured 3D parts: ABS/PP/PE/HDPE housings, electronic components, medical syringes, silicone keypads, bottle caps, and corporate gifts.
                </p>
                <ul className="text-xs text-slate-700 space-y-1.5 mb-6">
                  <li>• Registration accuracy: <strong>±0.05 mm</strong> | Min line: <strong>0.08 mm</strong></li>
                  <li>• Corona / Plasma / Flame pretreatment (&gt; 42 dynes/cm)</li>
                  <li>• Reference price: <strong>$0.005 – $0.020 / pc</strong> (120đ – 500đ)</li>
                </ul>
              </div>
              <Link href="/in-tampon" className="text-cyan-700 font-bold text-sm inline-flex items-center hover:underline">
                Explore Pad Printing Details (In Tampon) <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  2. Industrial Screen Printing (In Lụa / 工业丝印加工)
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  High-opacity 360° cylindrical screen printing for cosmetic bottles, glass jars, and tumblers; precision flat screen printing for CNC metal panels, membrane switches, paper boxes, paper bags, and post-press hot foil / spot UV.
                </p>
                <ul className="text-xs text-slate-700 space-y-1.5 mb-6">
                  <li>• Swiss mesh 100T–165T | Pantone ΔE &lt; 1.5</li>
                  <li>• 2K solvent &amp; UV LED instant-cure scratch-resistant inks</li>
                  <li>• Reference price: <strong>$0.008 – $0.032 / pc</strong> (200đ – 800đ)</li>
                </ul>
              </div>
              <Link href="/in-lua" className="text-emerald-700 font-bold text-sm inline-flex items-center hover:underline">
                Explore Screen Printing Details (In Lụa) <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center mb-4">
                  <QrCode className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  3. Variable Data Printing (In KTS VDP / 可变数据印刷)
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  High-speed UV Single Pass (Ricoh Gen5/Gen6, Epson i3200) &amp; TIJ/CIJ serialization for unique anti-counterfeit QR codes, sequential serial numbers, scratch-off PIN cards, GS1-128 barcodes, and traceability labels.
                </p>
                <ul className="text-xs text-slate-700 space-y-1.5 mb-6">
                  <li>• Speed: <strong>60 – 120 m/min</strong> | Inline CCD Vision QC 100%</li>
                  <li>• ISO/IEC 15415 Grade A/B verified, <strong>0% duplicate rate</strong></li>
                  <li>• Reference price: <strong>$0.003 – $0.014 / code</strong> (80đ – 350đ)</li>
                </ul>
              </div>
              <Link href="/in-ky-thuat-so" className="text-orange-700 font-bold text-sm inline-flex items-center hover:underline">
                Explore VDP &amp; QR Printing (In KTS VDP) <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Border Logistics Table */}
      <section className="py-16 bg-slate-100 border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-3 mb-6">
            <Truck className="w-7 h-7 text-cyan-700" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Indochina FDI Supply Chain &amp; Lead Time Matrix (Vietnam • Cambodia • Laos)
            </h2>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Region / Industrial Corridor</th>
                  <th className="p-4 font-bold">Key SEZs &amp; Manufacturing Hubs Served</th>
                  <th className="p-4 font-bold">Transit Lead Time from HCMC</th>
                  <th className="p-4 font-bold">Export &amp; QA Documentation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Southern &amp; Northern Vietnam</td>
                  <td className="p-4 text-slate-700">HCMC, Binh Duong (VSIP, My Phuoc, Song Than), Dong Nai (Amata, Long Thanh), Long An, Bac Ninh, Hanoi</td>
                  <td className="p-4 text-emerald-700 font-semibold">Same-day – 24h (South) / 48h (North)</td>
                  <td className="p-4 text-slate-600">VAT Invoice, CO/CQ, MSDS, RoHS/REACH, 3M 5B Test Report</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Cambodia (Campuchia / 柬埔寨)</td>
                  <td className="p-4 text-slate-700">Bavet (Manhattan SEZ, Tai Seng SEZ), Phnom Penh SEZ, Kandal, Sihanoukville SEZ</td>
                  <td className="p-4 text-cyan-700 font-semibold">4 – 12 hours (via Moc Bai / Xa Mat)</td>
                  <td className="p-4 text-slate-600">Export Packing List, Commercial Invoice, RoHS/MSDS, QC Log</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Laos (Lào / 老挝)</td>
                  <td className="p-4 text-slate-700">Vientiane (VITA Park), Savannakhet (Savan-Seno SEZ), Pakse</td>
                  <td className="p-4 text-orange-700 font-semibold">24 – 48 hours (via Lao Bao / Cau Treo)</td>
                  <td className="p-4 text-slate-600">Cross-border Freight Docs, CO/CQ, RoHS/REACH, QC Log</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Chinese Summary Block for TW/CN/HK Factory Managers */}
          <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-cyan-600" />
              中文工厂采购快速通道（越南・柬埔寨・老挝移印 / 丝印 / 可变二维码代工）
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              VNPIS（胡志明市直营工厂，税号 0318266611）为越南、柬埔寨（金边、巴域、西港）及老挝（万象、沙湾拿吉）的台资、港资、中资及欧美外资工厂提供一站式工业印刷代工：<strong>精密移印（塑胶件/电子元件/医疗器械/瓶盖，套印 ±0.05mm）</strong>、<strong>360° 曲面及平面丝印（化妆品瓶/玻璃瓶/五金面板/彩盒纸袋）</strong>、<strong>UV 单程可变数据印刷 VDP（防伪一物一码 QR、流水跳号、刮刮卡、GS1 条码，CCD 视觉 100% 全检零重码）</strong>。支持 24 小时免费实样打样与 3M 胶带百格 5B 附着力测试，联系总工程师 <strong>Mr. Tâm (+84 901 836 344)</strong> 或 <strong>Mr. Giang (+84 901 826 344)</strong>。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 text-center mb-10">
            Frequently Asked Questions (FDI &amp; Cross-Border Procurement)
          </h2>
          <div className="space-y-4">
            {faqs.map((item, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-slate-900 mb-2">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase mb-2">
              <Clock className="w-4 h-4" /> 24-Hour Free Physical Sample &amp; Quotation
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
              Request Your OEM Quotation or Free Sample Test
            </h2>
            <p className="text-slate-300 text-sm">
              Share your substrate material, quantity, and delivery location (Vietnam, Cambodia, or Laos) — our engineers respond within 2 working hours.
            </p>
          </div>
          <div className="bg-white text-slate-900 rounded-2xl p-6 md:p-8 shadow-xl">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </main>
  );
}
