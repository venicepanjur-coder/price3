import { FabricType, MotorType, RemoteType } from './types';

// Images
export const IMAGES = {
  // Using a placeholder that matches the requested logo style. 
  // In a real deployment, replace this with the actual uploaded URL of the Venice Panjur logo.
  logo: "/logo_modern.png", // Local image from public folder
  // High-quality architectural image for the zip screen context
  hero: "https://images.unsplash.com/photo-1629079448443-4f9647203b5b?q=80&w=2400&auto=format&fit=crop",
  social_qr: "/venice_instagram_qr.png"
};

export const SOCIAL_MEDIA = {
  instagram: "@venice_zip_perde",
  facebook: "Venice Panjur", // Assumed based on name
  website: "www.venicepanjur.com"
};

// Pricing Matrix Structure: 
// We use a simplified set of breakpoints based on the screenshots.
// Widths: 1000, 2000, 3000, 4000, 5000
// Heights: 1000, 2000, 3000, 4000
// Access: MATRIX[Fabric][Motor][WidthIndex][HeightIndex]

export const WIDTH_BREAKPOINTS = [1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000];
export const HEIGHT_BREAKPOINTS = [1000, 1500, 2000, 2500, 3000, 3500, 4000];

// Helper to get index
export const getPriceFromMatrix = (
  width: number,
  height: number,
  matrix: number[][]
): number => {
  // Find the smallest breakpoint that is >= the dimension
  let wIndex = WIDTH_BREAKPOINTS.findIndex((b) => width <= b);
  let hIndex = HEIGHT_BREAKPOINTS.findIndex((b) => height <= b);

  // If larger than max, use max
  if (wIndex === -1) wIndex = WIDTH_BREAKPOINTS.length - 1;
  if (hIndex === -1) hIndex = HEIGHT_BREAKPOINTS.length - 1;

  // Safety check
  if (!matrix[hIndex] || matrix[hIndex][wIndex] === undefined) {
    // Fallback logic if out of bounds (return max or calculate pro-rata - returning max for safety)
    return matrix[matrix.length - 1][matrix[0].length - 1];
  }

  return matrix[hIndex][wIndex];
};

// DATA EXTRACTED FROM SCREENSHOTS (Approximated for breakpoints)
// Rows = Height, Cols = Width

// 1. Mosel + Copaco
const MOSEL_COPACO = [
  // H 1000 | W: 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000
  [175.15, 211.39, 247.63, 283.87, 320.11, 356.35, 392.59, 428.83, 465.07],
  // H 1500
  [189.10, 225.34, 261.58, 297.82, 334.06, 370.30, 406.54, 442.78, 479.02],
  // H 2000
  [203.05, 239.29, 275.53, 311.77, 348.01, 384.25, 420.49, 456.73, 492.97],
  // H 2500
  [216.91, 253.15, 289.39, 325.63, 361.87, 398.11, 434.35, 470.59, 506.83],
  // H 3000
  [230.86, 267.10, 303.34, 339.58, 375.82, 412.06, 448.30, 484.54, 520.78],
  // H 3500
  [280.66, 334.82, 388.98, 443.14, 470.22, 524.38, 605.61, 659.77, 713.93],
  // H 4000
  [294.52, 348.68, 402.84, 457.00, 511.16, 565.32, 619.48, 673.64, 727.80]
];

// 2. Somfy + Copaco
const SOMFY_COPACO = [
  // H 1000
  [287.17, 323.41, 359.65, 395.89, 432.13, 468.37, 504.61, 540.85, 577.09],
  // H 1500
  [301.12, 337.36, 373.60, 409.84, 446.08, 482.32, 518.56, 554.80, 591.04],
  // H 2000
  [315.07, 351.31, 387.55, 419.54, 460.03, 496.27, 532.51, 568.75, 604.99],
  // H 2500
  [328.94, 365.18, 401.42, 437.66, 473.90, 510.14, 546.38, 582.62, 618.86],
  // H 3000
  [342.89, 379.13, 415.37, 451.61, 487.85, 524.09, 560.33, 596.57, 632.81],
  // H 3500
  [392.68, 446.84, 501.00, 555.16, 609.32, 663.48, 717.64, 771.80, 825.96],
  // H 4000
  [406.54, 460.70, 514.86, 569.02, 623.18, 677.34, 731.50, 785.66, 839.82]
];

// 3. Mosel + Serge Ferrari
const MOSEL_SERGE = [
  // H 1000
  [215.25, 271.53, 327.82, 384.11, 440.39, 496.68, 552.97, 609.26, 665.54],
  // H 1500
  [229.20, 285.48, 341.77, 398.06, 454.34, 510.63, 566.92, 623.21, 679.49],
  // H 2000
  [243.15, 299.43, 355.72, 412.01, 468.30, 524.58, 580.87, 637.16, 693.44],
  // H 2500
  [257.01, 313.30, 369.58, 425.87, 482.16, 538.45, 594.73, 651.02, 707.31],
  // H 3000
  [346.89, 441.15, 535.40, 629.66, 723.91, 818.17, 912.42, 1006.68, 1100.93],
  // H 3500
  [360.85, 455.10, 549.35, 643.61, 737.86, 832.12, 926.37, 1020.63, 1114.88],
  // H 4000
  [374.71, 468.96, 563.22, 657.47, 751.73, 845.98, 940.24, 1034.49, 1128.75]
];

// 4. Somfy + Serge Ferrari
const SOMFY_SERGE = [
  // H 1000
  [327.27, 383.56, 439.84, 496.13, 552.42, 608.70, 664.99, 721.28, 777.57],
  // H 1500
  [341.22, 397.51, 453.79, 510.08, 566.37, 622.65, 678.94, 735.23, 791.52],
  // H 2000
  [355.17, 411.46, 467.74, 524.03, 580.32, 636.61, 692.89, 749.18, 805.47],
  // H 2500
  [369.03, 425.32, 481.61, 537.89, 594.18, 650.47, 706.76, 763.04, 819.33],
  // H 3000
  [458.92, 553.17, 647.43, 741.68, 835.94, 930.19, 1024.45, 1118.70, 1212.95],
  // H 3500
  [472.87, 567.12, 661.38, 755.63, 849.89, 944.14, 1038.40, 1132.65, 1179.78],
  // H 4000
  [486.73, 580.99, 675.24, 769.49, 863.75, 958.00, 1052.26, 1146.51, 1240.77]
];

export const PRICING_MATRICES = {
  [FabricType.Copaco]: {
    [MotorType.Mosel]: MOSEL_COPACO,
    [MotorType.Somfy]: SOMFY_COPACO,
  },
  [FabricType.SergeFerrari]: {
    [MotorType.Mosel]: MOSEL_SERGE,
    [MotorType.Somfy]: SOMFY_SERGE,
  }
};

// Remote Pricing
export const REMOTE_PRICING = {
  [MotorType.Mosel]: {
    [RemoteType.Channel1]: 10.35,
    [RemoteType.Channel5]: 16.26,
    [RemoteType.ChannelMulti]: 19.25, // 15 ch
  },
  [MotorType.Somfy]: {
    [RemoteType.Channel1]: 54.00,
    [RemoteType.Channel5]: 92.00,
    [RemoteType.ChannelMulti]: 253.50, // 16 ch
  }
};

// Installation Pricing (Montaj)
// Structure: [MaxQuantity, Price_Izmir, Price_Outside]
// 0-2 -> Index 0
// 3-5 -> Index 1
// 5-10 -> Index 2 (Any > 5 treated as this tier for now, or per additional)
export const INSTALLATION_PRICES = [
  { maxQty: 2, izmir: 600, outside: 700 },
  { maxQty: 5, izmir: 800, outside: 900 },
  { maxQty: 999, izmir: 1100, outside: 1200 }, // Using 999 for > 5 logic
];


// Logistics Constants
export const FUEL_CONSUMPTION_PER_100KM = 10.0;
export const DIESEL_PRICE_EUR = 1.20;
export const DAILY_TEAM_FOOD_COST_EUR = 35.00;
export const TEAM_SIZE = 3;
export const DEFAULT_HOTEL_PRICE_EUR = 35.00;
export const FIXED_TRIP_MULTIPLIER = 4;
export const DEFAULT_ORIGIN = "İzmir, Bayraklı";

// Auto-suggest locations (Major Turkish Cities)
export const TURKISH_CITIES = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
  "Aydın", "Balıkesir", "Bartın", "Batman", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan",
  "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
  "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli", "Kırşehir",
  "Kilis", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
  "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas",
  "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
];

// --- DOCUMENT CONTENT CONSTANTS ---

export const INTRO_CONTENT = {
  "zip_perde_sistemleri_detayli_ozellikler": {
    "genel_tanim": {
      "urun_adi": "Zip Screen / Zip Perde Sistemleri",
      "temel_islev": "Dış mekan güneş koruması, rüzgar direnci ve haşere engelleme.",
      "calisma_prensibi": "Kumaşın yan kenarlarındaki fermuar (zip) düzeneğinin, yan kanallar (raylar) içerisinde kilitli hareket etmesi prensibi (Z-Lock Teknolojisi)."
    },
    "teknik_limitler_ve_boyutlar": {
      "standart_sistemler": {
        "maksimum_genislik": "5.0 metre",
        "maksimum_yukseklik": "4.0 metre",
        "maksimum_alan": "14 m²"
      },
      "extreme_sistemler": {
        "tanim": "Geniş açıklıklar ve ticari alanlar için güçlendirilmiş sistemler.",
        "maksimum_genislik": "7.0 metre",
        "maksimum_yukseklik": "5.0 metre",
        "maksimum_alan": "35 m²"
      },
      "kaset_baslik_secenekleri": {
        "boyutlar": ["100mm", "125mm", "150mm", "190mm (Extreme için)"],
        "tipler": ["Tam Kapalı Kaset (Fully Enclosed)", "Yarı Açık (Semi Fascia)", "Açık Braket (Open Bracket)"]
      }
    },
    "performans_verileri": {
      "ruzgar_dayanimi": {
        "siniflandirma": "Sınıf 6 (Class 6) - EN 13561 standartlarına göre.",
        "hiz_limiti": "Standart modellerde 110-120 km/s ( Belli ölçülere ve durumlara göre geçerlidir )",
        "ozellik": "Fırtınalı havalarda kumaşın raydan çıkmasını engelleyen kilit sistemi."
      },
      "isi_ve_enerji_kontrolu": {
        "isi_blokaji": "Güneş enerjisini cam yüzeye ulaşmadan %85 ile %90 oranında bloke eder.",
        "g_degeri_etkisi": "Dış mekan kullanımında G-değerini (ısı geçirgenliği) 0.08 - 0.11 seviyelerine kadar düşürerek yüksek enerji tasarrufu sağlar."
      },
      "uv_korumasi": "Kumaş türüne bağlı olarak %90 ile %99 arasında UV blokajı."
    },
    "kumas_teknolojisi": {
      "populer_seriler": [
        {
          "marka": "Copaco",
          "seri": "Serge 600",
          "ozellikler": "%5 Açıklık, %42 Cam Elyafı + %58 PVC, Yangın Sınıfı B1/M1."
        },
        {
          "marka": "Serge Ferrari",
          "seri": "Soltis Horizon 86 / Perform 92",
          "ozellikler": "Pre-contraint teknolojisi (boyutsal kararlılık), yüksek ısı kalkanı."
        },
        {
          "marka": "Rollease Acmeda",
          "seri": "Visiontex & Mode",
          "ozellikler": "%1 açıklık (Visiontex Ultra) ile tam mahremiyet veya %0 açıklık (Mode Zero) ile tam karartma."
        }
      ],
      "renk_secenekleri": {
        "notr_tonlar": ["Gri/Antrasit", "Beyaz/İnci", "Saf Siyah", "Kömür Grisi"],
        "mimari_tonlar": ["Bronz", "Kumtaşı", "Yeşim Nehri (Jade River)", "Mango", "Oyster Shell"]
      }
    },
    "otomasyon_ve_kontrol": {
      "motor_markalari": ["Somfy (Altus RTS, Maestra)", "Rollease Acmeda (Automate ARC)", "Elero"],
      "kontrol_yontemleri": [
        "Uzaktan Kumanda (1, 5 veya 15 Kanallı)",
        "Akıllı Telefon Uygulaması (Automate Pulse Hub, Connexoon) ( Ayrıca Projelendirilir )",
        "Duvar Anahtarı"
      ],
      "sensorler": "Güneş ve Rüzgar sensörleri (Eolis RTS, Automate Wind+Sun) sayesinde hava koşullarına göre otomatik açılma/kapanma."
    },
    "montaj_ve_yapi_ozellikleri": {
      "ozel_cozumler": {
        "ultra_lock": "Perdeyi kapatırken otomatik gerdirme ve kilitleme yapan patentli sistem.",
        "ganzglasecke": "Tam cam köşeler için profilsiz, fermuarlı köşe birleşim detayı (ROMA).",
        "sineklik_modu": "Tam kapalı pozisyonda yan kanallar ve alt conta sayesinde böcek girişini %100 engeller."
      },
      "alt_cita_conta_sistemleri": {
        "f56_standart": "Standart ağırlık çıtası.",
        "f72_agir_hizmet": "Geniş açıklıklar ve rüzgarlı alanlar için ekstra ağırlık çıtası.",
        "sizdirmazlik": "Zemin bozukluklarını tolere eden esnek kauçuk contalar."
      }
    },
    "bakim_talimatlari": {
      "temizlik_sikligi": "En az 3 ayda bir, sahil kesimlerinde daha sık.",
      "yontem": "Yumuşak fırça ile toz alma, pH nötr deterjan ve ılık su ile yıkama.",
      "yasaklar": "Yüksek basınçlı su, aşındırıcı kimyasallar ve yağ bazlı (WD-40) spreyler kullanılmamalıdır.",
      "onemli_uyari": "Kumaş ıslakken sarılmamalıdır (küf riski), eğer sarıldıysa en kısa sürede açılıp kurutulmalıdır."
    }
  }
};

export const WARRANTY_CONTENT = {
  "garanti_politikasi": {
    "baslik": "Zip Perde Sistemleri Garanti ve Kullanım Koşulları",
    "genel_aciklama": "Tüm Zip Perde sistemlerimiz, üretim ve montaj hatalarına karşı koruma altındadır. Sistemlerin uzun ömürlü olması için belirtilen rüzgar sınıflarına ve bakım talimatlarına uyulması gerekmektedir.",
    "garanti_sureleri": [
      {
        "baslik": "Motor",
        "detay": "Somfy Motorlar 5 yıl, Mosel motorlar ise 2 yıl garantilidir."
      },
      {
        "baslik": "Genel Garanti",
        "detay": "İmalat ve montaj kaynaklı hatalara karşı sistem 2 yıl garantilidir."
      }
    ],
    "teknik_kapsam": {
      "ruzgar_dayanimi": "49 km/s'e kadar rüzgar dayanımı garanti edilir. Bazı özel serilerde kapalı pozisyonda 110 km/s hıza kadar dayanıklılık test edilmiştir."
    },
    "garanti_disi_durumlar": [
      "Kumaşta oluşan kırışıklıklar veya kat izleri (kumaşın doğal yapısı gereği oluşabilir ve performans hatası sayılmaz).",
      "Rüzgar sensörü kullanılmayan sistemlerde fırtına, dolu veya yoğun kar yağışı nedeniyle oluşan hasarlar.",
      "Sisteme yetkisiz kişilerce yapılan müdahaleler, onarımlar veya parça değişiklikleri.",
      "Kumaş üzerine düşen yaprak, dal veya kuş pisliği gibi dış etkenlerin temizlenmemesinden kaynaklanan lekeler veya mekanizma sıkışmaları.",
      "Cam kırılmaları (Yanlış montaj veya termal gerilim kaynaklı olsa dahi genellikle zip perde garantisi kapsamına girmez)."
    ],
    "bakim_talimatlari": "Kumaş ve profiller ılık su ve aşındırıcı olmayan hafif bir temizlik maddesi ile temizlenmelidir. Yüksek basınçlı su (tazyikli yıkama) kullanılmamalıdır."
  }
};

export const TERMS_CONTENT = {
  "zip_perde_satis_sozlesmesi": {
    "sozlesme_kunyesi": {
      "tarih": "YYYY-AA-GG",
      "sozlesme_no": "Örn: 082025/009",
      "gecerlilik_tarihi": "7 Gün"
    },
    "taraflar": {
      "alici": {
        "unvan_ad_soyad": "Müşteri Tam Adı veya Ticari Unvanı",
        "vergi_dairesi_no": "Kurumsal ise V.D. ve Vergi No, Şahıs ise T.C. No",
        "adres": "Fatura Adresi",
        "telefon": "+90 5XX XXX XX XX",
        "eposta": "musteri@email.com"
      },
      "satici": {
        "firma_unvani": "Venice Panjur",
        "adres": "Adalet Mah. Manas Bulv. No: 47/B Folkart Towers A Kule Kat: 26 D: 2601 Bayraklı - İZMİR",
        "telefon": "+90 232 218 21 52",
        "vergi_bilgileri": "Bayraklı V.D. / 1234567890",
        "yetkili_kisi": "Satış Yöneticisi"
      }
    },
    "urun_ve_teknik_ozellikler": {
      "sistem_genel_tanimi": "Zip Perde Sistemi (Dış Cephe Fermuarlı Perde)",
      "teknik_detaylar": {
        "kutu_yuksekligi": "105 mm veya 131 mm (Sistem yüksekliğine göre)",
        "yan_raylar": "45x33 mm Özel Profil Destekli",
        "boru_ozellikleri": "78mm çap, 1.2mm et kalınlığı (Galvaniz/Alüminyum)",
        "alt_bitim": "Ekstra ağırlıklı alüminyum alt bitim lameli"
      },
      "kumas_bilgisi": {
        "marka_model": "Seçilen Kumaş (Copaco / Serge Ferrari)",
        "renk": "Antrasit Gri / RAL 7016 (Standart)",
        "agirlik": "380 - 550 gr/m² (Kumaş tipine göre)",
        "ozellik": "Alev yürütmez, UV dayanımlı, Boyutsal kararlılık"
      },
      "motor_ve_otomasyon": {
        "marka": "Seçilen Motor (Somfy / Mosel)",
        "model_tipi": "Tubular Panjur Motoru (Düz veya Alıcılı)",
        "teknik_gucler": {
          "tork": "20-40 Nm (Metrekareye göre değişken)",
          "hiz": "12 rpm",
          "voltaj": "230V"
        },
        "kumanda": "Çok Kanallı Kumanda veya Duvar Tipi"
      }
    },
    "fiyatlandirma_ve_odeme": {
      "para_birimi": "TL veya EUR",
      "kur_politikasi": "Dövizli sözleşmelerde ödeme günündeki TCMB veya Serbest Piyasa Efektif Satış Kuru esas alınır.",
      "kdv_orani": "%20",
      "odeme_plani": {
        "is_avansi": {
          "tutar": 0.00,
          "vade": "Sözleşme imza tarihinde (%50)"
        },
        "teslimat_odemesi": {
          "tutar": 0.00,
          "vade": "İş tesliminde / Montaj günü (Kalan Bakiye)"
        }
      },
      "banka_bilgileri": {
        "banka_adi": "Banka İsmi",
        "iban": "TRXX 0000 0000 0000 0000 0000 00",
        "hesap_sahibi": "Firma Unvanı"
      }
    },
    "teslimat_ve_montaj_kosullari": {
      "teslim_suresi": "İş avansının ödenmesinden itibaren 15-20 iş günü",
      "nakliye_durumu": "Fiyata Dahildir",
      "elektrik_tesisati": "UYARI: Elektrik hattının montaj yerine kadar çekilmesi Müşteri'ye aittir. Firma sadece motor bağlantısını yapar.",
      "hazirlik": "Montaj alanındaki eşyaların çekilmesi ve çalışma alanının hazırlanması Müşteri sorumluluğundadır."
    },
    "garanti_ve_servis": {
      "genel_garanti": "İmalat ve montaj hatalarına karşı 2 Yıl.",
      "motor_garantisi": "Markaya göre 5 Yıl (Somfy) veya 2 Yıl (Mosel).",
      "kumas_garantisi": "Markaya göre 5 Yıl (Copaco/Serge Ferrari).",
      "kapsam_disi": [
        "Şebeke voltajı dalgalanmalarından kaynaklı motor arızaları",
        "Rüzgar sensörü kullanılmayan durumlarda fırtına kaynaklı hasarlar",
        "Kullanıcı hatası ve yetkisiz müdahaleler",
        "Kumaşta oluşabilecek doğal kırışıklıklar (Teknik tekstil doğası gereği)"
      ]
    },
    "yasal_hukumler": {
      "cayma_hakki": "Özel üretim (sipariş üzerine imalat) yapıldığı için, üretim başladıktan sonra keyfi cayma durumunda avans iadesi yapılmaz.",
      "mucbir_sebepler": "Doğal afet, grev, salgın hastalık gibi durumlarda teslimat süresi uzayabilir.",
      "anlasmazlik_cozumu": "İhtilaf halinde İzmir Mahkemeleri ve İcra Daireleri yetkilidir."
    },
    "onay": {
      "tarih": "YYYY-AA-GG",
      "alici_imza": "İmza / Kaşe",
      "satici_imza": "İmza / Kaşe"
    }
  }
};

export const QUOTE_NOTES_CONTENT = {
  "teklif_alt_bilgileri": {
    "ticari_kosullar": [
      "Teklifimiz, verildiği tarihten itibaren 7 gün süreyle geçerlidir.",
      "Dövizli tekliflerde fatura tarihindeki TCMB veya Serbest Piyasa Efektif Satış kuru esas alınır.",
      "Ödeme Planı: %50 Sipariş onayı ile birlikte nakit/havale, %50 İş tesliminde nakit/havale şeklindedir.",
      "Teslimat süresi, sipariş avansının hesabımıza geçmesinden itibaren yaklaşık 15-20 iş günüdür."
    ],
    "hizmet_kapsami_ve_istisnalar": {
      "dahil_olanlar": [
        "Ürün nakliyesi ve standart montaj işçiliği.",
        "Motor limit ayarlarının yapılması ve kumanda tanıtımı.",
        "Kullanıcı eğitimi."
      ],
      "haric_olanlar": [
        "Elektrik tesisatının (kablo hattı) montaj yapılacak noktaya kadar çekilmesi Müşteri sorumluluğundadır.",
        "İnşaat, boya, alçı ve tadilat işleri.",
        "Yüksek katlı montajlarda gerekmesi halinde vinç veya iskele kiralama bedeli.",
        "Akıllı ev otomasyon entegrasyonu (Talep edilirse ekstra ücretlendirilir)."
      ]
    },
    "teknik_uyarilar_ve_garanti_notlari": {
      "ruzgar_kullanimi": "Ürünlerimiz Class 3 (yaklaşık 49 km/s) rüzgar dayanımına sahiptir. Ancak fırtına, dolu ve yoğun kar yağışı gibi ekstrem hava koşullarında sistemin kapalı (kumaşın sarılı) tutulması gerekmektedir.",
      "kumas_yapisi": "Teknik tekstil kumaşlarda (Screen/Soltis), hava sıcaklık değişimlerine bağlı olarak esneme kaynaklı minimal dalgalanmalar (V-formasyonu) görülebilir. Bu durum ürünün doğası gereğidir ve hata olarak kabul edilmez.",
      "elektrik_baglantisi": "Şebeke voltajındaki ani dalgalanmalardan kaynaklı motor arızaları garanti kapsamı dışındadır. Regülatör kullanımı önerilir."
    },
    "urun_ozellikleri_ozet": {
      "not": "Bu bölümü teklifinizin 'Ürün Açıklaması' kısmında kısa maddeler halinde kullanabilirsiniz.",
      "isi_kontrolu": "Mikro delikli yapısı sayesinde güneş ısısını camın dışından %97'ye kadar engeller, iç mekan serinliğini korur.",
      "fermuar_teknolojisi": "Özel fermuar (zip) sistemi sayesinde kumaş kanaldan çıkmaz, rüzgara karşı yüksek direnç gösterir ve tam sineklik işlevi görür.",
      "mahremiyet": "Gündüzleri içeriden dışarıyı net bir şekilde görmenizi sağlarken, dışarıdan içerinin görünmesini engelleyerek mahremiyet sağlar."
    }
  }
};