import React from 'react';
import { QuoteBreakdown } from '../types';
import { INTRO_CONTENT, WARRANTY_CONTENT, TERMS_CONTENT, IMAGES, QUOTE_NOTES_CONTENT, SOCIAL_MEDIA } from '../constants';
import { FileText, ShieldCheck, FileSignature, CheckCircle2, Zap, Wind, ThermometerSun, Eye, Ruler, Settings, Cpu, Droplets, Instagram, Facebook, Globe } from 'lucide-react';

interface QuoteDocumentProps {
    data: QuoteBreakdown;
}

const formatCurrency = (val: number, currency: string) => {
    return new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR' }).format(val);
};

const PageBreak = () => <div className="print-page-break h-0 w-full mb-8 print:block hidden border-t border-slate-100 print:border-none" />;

export const QuoteDocument: React.FC<QuoteDocumentProps> = ({ data }) => {
    const today = new Date().toLocaleDateString('tr-TR');
    const { zip_perde_sistemleri_detayli_ozellikler: specs } = INTRO_CONTENT;
    const terms = TERMS_CONTENT.zip_perde_satis_sozlesmesi;

    return (
        <div className="bg-slate-50 min-h-screen p-4 md:p-8 font-sans print:bg-white print:p-0 print:min-h-0">

            {/* --- PAGE 1: INTRODUCTION --- */}
            <div className="bg-white max-w-4xl mx-auto shadow-2xl rounded-none mb-8 print:shadow-none print:mb-0 print:rounded-none print:w-full print:max-w-none print:h-[29.7cm] print:overflow-hidden relative overflow-hidden">
                {/* Header/Hero */}
                <div className="bg-white text-slate-900 p-8 flex justify-between items-center print:p-8 border-b-4 border-slate-900">
                    <div>
                        <img src={IMAGES.logo} alt="Venice Panjur" className="h-24 w-auto object-contain" />
                    </div>
                    <div className="text-right">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 uppercase font-sans">Zip Perde <span className="text-yellow-500">Sistemleri</span></h1>
                        <p className="text-yellow-600 font-medium tracking-widest text-sm mt-1 uppercase">Estetik ve konforlu yaşam alanları</p>
                    </div>
                </div>
                {/* Hero Image */}
                <div className="w-full h-96 relative overflow-hidden print:h-80">
                    <img
                        src="/zip_perde_pergola.png"
                        alt="Zip Perde Pergola Uygulaması"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8 print:p-6">
                        <p className="text-white text-lg font-light max-w-2xl text-shadow">
                            {specs.genel_tanim.temel_islev}
                        </p>
                    </div>
                </div>

                <div className="p-8 print:p-8">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 border-l-8 border-yellow-500 pl-4 py-1 uppercase tracking-wide">Teknik Özellikler ve Performans</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 print:gap-y-4">

                        {/* 1. Genel & Limitler */}
                        <div className="space-y-6 print:space-y-4">
                            <div>
                                <h3 className="flex items-center text-md font-bold text-slate-900 mb-2 uppercase tracking-wide">
                                    <Ruler className="w-5 h-5 mr-2 text-yellow-600" />
                                    Teknik Limitler
                                </h3>
                                <div className="bg-slate-100 p-4 rounded-r-lg border-l-4 border-yellow-500 text-sm print:bg-slate-100">
                                    <div className="mb-0">
                                        <span className="font-semibold block text-slate-700">Standart Sistemler</span>
                                        <p className="text-slate-600">Max Genişlik: {specs.teknik_limitler_ve_boyutlar.standart_sistemler.maksimum_genislik}</p>
                                        <p className="text-slate-600">Max Alan: {specs.teknik_limitler_ve_boyutlar.standart_sistemler.maksimum_alan}</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="flex items-center text-md font-bold text-venice-800 mb-2 uppercase tracking-wide">
                                    <Wind className="w-4 h-4 mr-2" />
                                    Rüzgar Dayanımı
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {specs.performans_verileri.ruzgar_dayanimi.siniflandirma} <br />
                                    <strong>{specs.performans_verileri.ruzgar_dayanimi.hiz_limiti}</strong>
                                </p>
                            </div>

                            <div>
                                <h3 className="flex items-center text-md font-bold text-venice-800 mb-2 uppercase tracking-wide">
                                    <Cpu className="w-4 h-4 mr-2" />
                                    Otomasyon
                                </h3>
                                <ul className="list-disc pl-4 text-sm text-slate-600 space-y-1">
                                    {specs.otomasyon_ve_kontrol.kontrol_yontemleri.map((m, i) => (
                                        <li key={i}>{m}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* 2. Fabric, Heat, Maintenance */}
                        <div className="space-y-6 print:space-y-4">
                            <div>
                                <h3 className="flex items-center text-md font-bold text-venice-800 mb-2 uppercase tracking-wide">
                                    <ThermometerSun className="w-4 h-4 mr-2" />
                                    Isı ve Enerji Kontrolü
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed mb-2">
                                    {specs.performans_verileri.isi_ve_enerji_kontrolu.isi_blokaji}
                                </p>
                                <div className="flex items-center space-x-2 text-sm text-slate-700 bg-yellow-50 p-2 rounded border border-yellow-100 print:bg-yellow-50">
                                    <Zap className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                                    <span>{specs.performans_verileri.uv_korumasi}</span>
                                </div>
                            </div>

                            <div>
                                <h3 className="flex items-center text-md font-bold text-venice-800 mb-2 uppercase tracking-wide">
                                    <Settings className="w-4 h-4 mr-2" />
                                    Kumaş Teknolojisi
                                </h3>
                                <div className="space-y-2">
                                    {specs.kumas_teknolojisi.populer_seriler.map((k, i) => (
                                        <div key={i} className="text-sm border-l-2 border-venice-200 pl-3">
                                            <strong className="text-slate-700">{k.marka}</strong>
                                            <span className="text-slate-500 block text-xs">{k.ozellikler}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="flex items-center text-md font-bold text-venice-800 mb-2 uppercase tracking-wide">
                                    <Droplets className="w-4 h-4 mr-2" />
                                    Bakım
                                </h3>
                                <p className="text-slate-600 text-xs italic">
                                    {specs.bakim_talimatlari.yontem} <br />
                                    <span className="text-red-500 not-italic font-medium">Önemli: {specs.bakim_talimatlari.yasaklar}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <PageBreak />

            {/* --- PAGE 2: INVOICE / QUOTE --- */}
            <div className="bg-white max-w-4xl mx-auto shadow-2xl rounded-none mb-8 print:shadow-none print:mb-0 print:rounded-none p-12 min-h-[29.7cm] print:min-h-0 print:h-[29.7cm] print:w-full print:max-w-none relative">
                <div className="flex justify-between items-start mb-12 print:mb-8 border-b-2 border-slate-100 pb-6">
                    <div>
                        <img src={IMAGES.logo} alt="Venice Panjur" className="h-16 w-auto object-contain mb-4" />
                        <h2 className="text-4xl font-bold text-slate-900 uppercase tracking-tighter">TEKLİF <span className="text-yellow-500">DETAYI</span></h2>
                        <div className="flex items-center mt-2 space-x-2">
                            <div className="h-px bg-slate-300 w-12"></div>
                            <p className="text-slate-500 text-sm font-mono">REF: #{Math.floor(Math.random() * 10000)}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="mb-4">
                            <h3 className="text-xs uppercase tracking-widest text-yellow-600 font-bold mb-1">Müşteri</h3>
                            <p className="text-slate-900 font-bold text-lg">{data.customerName}</p>
                            <p className="text-slate-600 text-sm">{data.projectReference}</p>
                        </div>
                        <div>
                            <h3 className="text-xs uppercase tracking-widest text-yellow-600 font-bold mb-1">Tarih</h3>
                            <p className="text-slate-900 font-mono">{today}</p>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="mb-8 print:mb-6">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-900 text-white uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4 text-left font-bold tracking-wider rounded-l-md border-b-4 border-yellow-500">Ürün Açıklaması</th>
                                <th className="px-6 py-4 text-right font-bold tracking-wider border-b-4 border-yellow-500">Birim Fiyat</th>
                                <th className="px-6 py-4 text-right font-bold tracking-wider border-b-4 border-yellow-500">Adet</th>
                                <th className="px-6 py-4 text-right font-bold tracking-wider rounded-r-md border-b-4 border-yellow-500">Toplam</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.itemizedProducts.map((item, i) => (
                                <tr key={i}>
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-slate-800">Zip Screen System</p>
                                        <p className="text-slate-500 text-xs mt-1">
                                            {item.dimensions} | {data.fabric} | {data.motor}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4 text-right text-slate-600">{formatCurrency(item.unitPrice, data.currency)}</td>
                                    <td className="px-6 py-4 text-right text-slate-600">{item.quantity}</td>
                                    <td className="px-6 py-4 text-right font-medium text-slate-900">{formatCurrency(item.total, data.currency)}</td>
                                </tr>
                            ))}
                            {/* Remote Control Line Item */}
                            <tr>
                                <td className="px-6 py-4">
                                    <p className="font-medium text-slate-800">Control Systems</p>
                                    <p className="text-slate-500 text-xs mt-1">Remote & Automation units</p>
                                </td>
                                <td className="px-6 py-4 text-right text-slate-600">-</td>
                                <td className="px-6 py-4 text-right text-slate-600">-</td>
                                <td className="px-6 py-4 text-right font-medium text-slate-900">{formatCurrency(data.remoteCost, data.currency)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Totals */}
                <div className="flex justify-end mb-12 print:mb-8">
                    <div className="w-72 space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-100">


                        <div className="pt-4 border-t-2 border-slate-200">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-medium text-slate-700 text-sm">Ara Toplam (KDV Hariç)</span>
                                <span className="font-bold text-lg text-slate-800">{formatCurrency(data.subtotalCost, data.currency)}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-slate-700 text-sm">KDV (%20)</span>
                                <span className="font-bold text-lg text-slate-800">{formatCurrency(data.vatAmount, data.currency)}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-slate-300">
                                <span className="font-bold text-slate-900 uppercase text-lg">GENEL TOPLAM</span>
                                <span className="font-bold text-2xl text-slate-900">{formatCurrency(data.finalPriceWithVat, data.currency)}</span>
                            </div>
                            <div className="w-full bg-yellow-400 h-2 rounded-full mt-2"></div>
                            <p className="text-xs text-right text-slate-500 mt-1 italic">Fiyatlarımıza %20 KDV ilave edilmiştir.</p>
                        </div>
                    </div>
                </div>

                {/* New Footer Section on Page 2 */}
                <div className="mt-8 border-t-4 border-slate-900 pt-8">
                    {/* Product Features Summary */}
                    <div className="grid grid-cols-3 gap-6 mb-8 text-xs">
                        <div className="bg-slate-900 text-white p-4 rounded-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-500 opacity-10 rounded-bl-full -mr-8 -mt-8"></div>
                            <strong className="block text-yellow-400 mb-2 uppercase tracking-wide font-bold">Isı Kontrolü</strong>
                            <p className="text-slate-300 leading-relaxed">{QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.urun_ozellikleri_ozet.isi_kontrolu}</p>
                        </div>
                        <div className="bg-slate-100 text-slate-800 p-4 rounded-lg border-l-4 border-yellow-500">
                            <strong className="block text-slate-900 mb-2 uppercase tracking-wide font-bold">Fermuar Teknolojisi</strong>
                            <p className="text-slate-600 leading-relaxed">{QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.urun_ozellikleri_ozet.fermuar_teknolojisi}</p>
                        </div>
                        <div className="bg-slate-100 text-slate-800 p-4 rounded-lg border-l-4 border-yellow-500">
                            <strong className="block text-slate-900 mb-2 uppercase tracking-wide font-bold">Mahremiyet</strong>
                            <p className="text-slate-600 leading-relaxed">{QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.urun_ozellikleri_ozet.mahremiyet}</p>
                        </div>
                    </div>

                    {/* Terms & Notes Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-xs">
                        {/* Left Column */}
                        <div className="space-y-5">
                            <div>
                                <h4 className="font-bold text-venice-800 uppercase mb-2 border-b border-venice-100 pb-1">Ticari Koşullar</h4>
                                <ul className="list-disc pl-3 space-y-1.5 text-slate-600 marker:text-venice-400">
                                    {QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.ticari_kosullar.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-venice-800 uppercase mb-2 border-b border-venice-100 pb-1">Hizmet Kapsamı</h4>
                                <ul className="list-disc pl-3 space-y-1.5 text-slate-600 marker:text-green-500">
                                    {QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.hizmet_kapsami_ve_istisnalar.dahil_olanlar.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-5">
                            <div>
                                <h4 className="font-bold text-venice-800 uppercase mb-2 border-b border-venice-100 pb-1">İstisnalar & Müşteri Sorumluluğu</h4>
                                <ul className="list-disc pl-3 space-y-1.5 text-slate-600 marker:text-red-400">
                                    {QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.hizmet_kapsami_ve_istisnalar.haric_olanlar.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-venice-800 uppercase mb-2 border-b border-venice-100 pb-1">Teknik Önemli Notlar</h4>
                                <div className="space-y-2 text-slate-600">
                                    <p><span className="font-semibold text-slate-700">Rüzgar:</span> {QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.teknik_uyarilar_ve_garanti_notlari.ruzgar_kullanimi}</p>
                                    <p><span className="font-semibold text-slate-700">Kumaş:</span> {QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.teknik_uyarilar_ve_garanti_notlari.kumas_yapisi}</p>
                                    <p><span className="font-semibold text-slate-700">Elektrik:</span> {QUOTE_NOTES_CONTENT.teklif_alt_bilgileri.teknik_uyarilar_ve_garanti_notlari.elektrik_baglantisi}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <PageBreak />

            {/* --- PAGE 3: WARRANTY --- */}
            <div className="bg-white max-w-4xl mx-auto shadow-2xl rounded-none mb-8 print:shadow-none print:mb-0 print:rounded-none p-12 min-h-[29.7cm] print:min-h-0 print:h-[29.7cm] print:w-full print:max-w-none relative">
                <div className="flex items-center mb-8 border-b-2 border-slate-900 pb-4">
                    <ShieldCheck className="w-10 h-10 text-yellow-600 mr-4" />
                    <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tighter">{WARRANTY_CONTENT.garanti_politikasi.baslik}</h2>
                </div>

                <p className="text-slate-700 mb-8 leading-relaxed border-l-4 border-yellow-500 pl-4 bg-slate-50 py-4 rounded-r print:bg-slate-50 italic">
                    {WARRANTY_CONTENT.garanti_politikasi.genel_aciklama}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <h3 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-wider">Garanti Süreleri</h3>
                        <ul className="space-y-4">
                            {WARRANTY_CONTENT.garanti_politikasi.garanti_sureleri.map((item, index) => (
                                <li key={index} className="flex items-start">
                                    <CheckCircle2 className="w-5 h-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-700">{item.baslik}: </span>
                                        <span className="text-slate-600 text-sm">{item.detay}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-wider">Teknik Kapsam</h3>
                        <div className="space-y-4 text-sm text-slate-600">
                            <div className="p-3 bg-slate-50 rounded print:bg-slate-50">
                                <strong className="block text-slate-800 mb-1">Rüzgar Dayanımı</strong>
                                {WARRANTY_CONTENT.garanti_politikasi.teknik_kapsam.ruzgar_dayanimi}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-8">
                    <h3 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-wider">Garanti Dışı Durumlar</h3>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                        {WARRANTY_CONTENT.garanti_politikasi.garanti_disi_durumlar.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg print:bg-blue-50">
                    <h3 className="font-bold text-blue-800 mb-2 uppercase text-xs tracking-wider">Bakım Talimatı</h3>
                    <p className="text-sm text-blue-700">
                        {WARRANTY_CONTENT.garanti_politikasi.bakim_talimatlari}
                    </p>
                </div>
            </div>

            <PageBreak />

            {/* --- PAGE 4 & 5: SALES CONTRACT --- */}
            <div className="bg-white max-w-4xl mx-auto shadow-2xl rounded-none mb-8 print:shadow-none print:mb-0 print:rounded-none p-12 min-h-[29.7cm] print:min-h-0 print:h-[29.7cm] print:w-full print:max-w-none flex flex-col justify-between relative">
                <div>
                    <div className="flex items-center justify-between mb-8 border-b-2 border-slate-900 pb-4">
                        <div className="flex items-center">
                            <FileSignature className="w-10 h-10 text-yellow-600 mr-4" />
                            <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tighter">SATIŞ SÖZLEŞMESİ</h2>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-bold text-slate-900">{today}</p>
                            <p className="text-xs text-slate-500">Geçerlilik: {terms.sozlesme_kunyesi.gecerlilik_tarihi}</p>
                        </div>
                    </div>

                    {/* Parties */}
                    <div className="grid grid-cols-2 gap-8 text-sm mb-8">
                        <div className="bg-slate-50 p-4 rounded border border-slate-100 print:bg-slate-50">
                            <h4 className="font-bold text-slate-800 mb-2 uppercase text-xs tracking-wider">ALICI</h4>
                            <p className="font-semibold text-slate-900 mb-1">{data.customerName}</p>
                            <p className="text-slate-600">{terms.taraflar.alici.adres}</p>
                            <p className="text-slate-600 mt-2 text-xs">Tel: {terms.taraflar.alici.telefon}</p>
                            <p className="text-slate-600 text-xs">Vergi D.: {terms.taraflar.alici.vergi_dairesi_no}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded border border-slate-100 print:bg-slate-50">
                            <h4 className="font-bold text-slate-800 mb-2 uppercase text-xs tracking-wider">SATICI</h4>
                            <p className="font-semibold text-slate-900 mb-1">{terms.taraflar.satici.firma_unvani}</p>
                            <p className="text-slate-600">{terms.taraflar.satici.adres}</p>
                            <p className="text-slate-600 mt-2 text-xs">Tel: {terms.taraflar.satici.telefon}</p>
                            <p className="text-slate-600 text-xs">{terms.taraflar.satici.vergi_bilgileri}</p>
                        </div>
                    </div>

                    {/* Technical Specs & Products */}
                    <div className="space-y-6 text-sm text-slate-700 mb-8">
                        <section>
                            <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-xs tracking-wider">1. Ürün ve Teknik Özellikler</h4>
                            <p className="mb-2 font-medium">{terms.urun_ve_teknik_ozellikler.sistem_genel_tanimi}</p>

                            <div className="grid grid-cols-2 gap-4 text-xs mb-3">
                                <ul className="list-disc pl-4 space-y-1">
                                    <li><span className="font-semibold">Kumaş:</span> {data.fabric} ({terms.urun_ve_teknik_ozellikler.kumas_bilgisi.renk})</li>
                                    <li><span className="font-semibold">Motor:</span> {data.motor} ({terms.urun_ve_teknik_ozellikler.motor_ve_otomasyon.model_tipi})</li>
                                </ul>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li><span className="font-semibold">Raylar:</span> {terms.urun_ve_teknik_ozellikler.teknik_detaylar.yan_raylar}</li>
                                    <li><span className="font-semibold">Kutu:</span> {terms.urun_ve_teknik_ozellikler.teknik_detaylar.kutu_yuksekligi}</li>
                                </ul>
                            </div>

                            <div className="bg-slate-50 p-3 rounded border border-slate-100 text-xs print:bg-slate-50">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-slate-200">
                                            <th className="pb-1">Kalem</th>
                                            <th className="pb-1">Ölçüler</th>
                                            <th className="pb-1 text-right">Adet</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.itemizedProducts.map((item, i) => (
                                            <tr key={i} className="border-b border-slate-100 last:border-0">
                                                <td className="py-1">{i + 1}. Zip Perde</td>
                                                <td className="py-1">{item.dimensions}</td>
                                                <td className="py-1 text-right">{item.quantity}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Payment & Delivery */}
                        <div className="grid grid-cols-2 gap-8">
                            <section>
                                <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-xs tracking-wider">2. Ödeme Planı</h4>
                                <div className="space-y-2 text-xs">
                                    <div className="flex justify-between">
                                        <span>Toplam Tutar (KDV Dahil):</span>
                                        <span className="font-bold">{formatCurrency(data.finalPriceWithVat, data.currency)}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>KDV Oranı:</span>
                                        <span>{terms.fiyatlandirma_ve_odeme.kdv_orani}</span>
                                    </div>
                                    <div className="mt-2 pt-2 border-t border-slate-100">
                                        <p><span className="font-semibold">Avans:</span> {terms.fiyatlandirma_ve_odeme.odeme_plani.is_avansi.vade}</p>
                                        <p><span className="font-semibold">Kalan:</span> {terms.fiyatlandirma_ve_odeme.odeme_plani.teslimat_odemesi.vade}</p>
                                    </div>
                                    <div className="mt-2 bg-slate-50 p-2 rounded print:bg-slate-50">
                                        <p className="font-bold text-slate-800 mb-1">{terms.fiyatlandirma_ve_odeme.banka_bilgileri.banka_adi}</p>
                                        <p className="font-mono">{terms.fiyatlandirma_ve_odeme.banka_bilgileri.iban}</p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-xs tracking-wider">3. Teslimat & Montaj</h4>
                                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                                    <li><span className="font-semibold">Süre:</span> {terms.teslimat_ve_montaj_kosullari.teslim_suresi}</li>
                                    <li><span className="font-semibold">Nakliye:</span> {terms.teslimat_ve_montaj_kosullari.nakliye_durumu}</li>
                                    <li className="text-red-600 font-semibold">{terms.teslimat_ve_montaj_kosullari.elektrik_tesisati}</li>
                                    <li>{terms.teslimat_ve_montaj_kosullari.hazirlik}</li>
                                </ul>
                            </section>
                        </div>

                        {/* Warranty & Legal */}
                        <section>
                            <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-xs tracking-wider">4. Garanti ve Yasal Hükümler</h4>
                            <p className="text-xs text-slate-600 mb-2">
                                {terms.garanti_ve_servis.genel_garanti} {terms.garanti_ve_servis.motor_garantisi} {terms.garanti_ve_servis.kumas_garantisi}
                            </p>
                            <p className="text-xs text-slate-500 italic">
                                {terms.yasal_hukumler.cayma_hakki} {terms.yasal_hukumler.anlasmazlik_cozumu}
                            </p>
                        </section>
                    </div>
                </div>

                {/* Closing / Signatures */}
                <div className="mt-4">
                    <div className="grid grid-cols-2 gap-12 pt-4 border-t border-slate-200">
                        <div>
                            <p className="font-bold text-slate-900 mb-8 uppercase text-xs tracking-wider">ALICI ONAYI</p>
                            <div className="h-16 border-b-2 border-slate-300 border-dashed"></div>
                            <p className="text-xs text-slate-400 mt-2">{terms.onay.alici_imza}</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-900 mb-8 uppercase text-xs tracking-wider">VENICE PANJUR ONAYI</p>
                            <div className="h-16 border-b-2 border-slate-300 border-dashed relative">
                                {/* Stamp placeholder */}
                                <div className="absolute top-2 right-10 w-24 h-24 border-4 border-yellow-600 rounded-full opacity-80 rotate-12 flex items-center justify-center text-yellow-700 font-bold text-xs uppercase tracking-widest text-center leading-none">
                                    Venice<br />Approved
                                </div>
                            </div>
                            <p className="text-xs text-slate-400 mt-2">{terms.onay.satici_imza}</p>
                        </div>
                    </div>

                    {/* Social Media & Contact Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                        {/* QR Code */}
                        <div className="flex flex-col items-center">
                            <img src={IMAGES.social_qr} alt="Instagram QR" className="w-24 h-24 object-contain mb-2" />
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest">Bizi Takip Edin</span>
                        </div>

                        {/* Social Links */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center space-x-3 text-slate-600">
                                <Instagram size={18} className="text-[#E1306C]" />
                                <span className="text-xs font-medium">{SOCIAL_MEDIA.instagram}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-slate-600">
                                <Facebook size={18} className="text-[#1877F2]" />
                                <span className="text-xs font-medium">{SOCIAL_MEDIA.facebook}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-slate-600">
                                <Globe size={18} className="text-slate-700" />
                                <span className="text-xs font-medium">{SOCIAL_MEDIA.website}</span>
                            </div>
                        </div>

                        {/* Contact Info (Right aligned) */}
                        <div className="text-right text-xs text-slate-500 space-y-1">
                            <p className="font-bold text-slate-900">Venice Panjur</p>
                            <p>Folkart Towers A Kule, Bayraklı - İZMİR</p>
                            <p>+90 232 218 21 52</p>
                            <p>info@venicepanjur.com</p>
                        </div>
                    </div>
                </div>
            </div>

        </div >
    );
};