export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  specs: string[];
}

export interface Brand {
  name: string;
  slug: string;
  url: string;
  description: string;
  country: string;
  category: string;
  bannerImage: string;
  logoColor: string;
  products: Product[];
}

export const brandsData: Brand[] = [
  {
    name: "Forbes Camper",
    slug: "forbes-camper",
    url: "https://www.marketdirect.com.au/",
    description: "Австралийн шилдэг бартаат замын аяллын чиргүүл үйлдвэрлэгч. 20+ жилийн туршлагатай, дэлхийд алдартай бренд.",
    country: "🇦🇺 Австрали",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1533873984035-25970ab07461?w=1200&h=400&fit=crop",
    logoColor: "#FF6B35",
    products: [
      {
        id: "1",
        name: "Off-Road Camper Trailer PRO",
        price: "15,000,000₮",
        description: "Хамгийн бат бөх бартаат замын чиргүүл. Усны хамгаалалттай, 3 хүн унтах багтаамжтай.",
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&h=400&fit=crop",
        specs: ["Жин: 850кг", "Урт: 4.2м", "Өргөн: 2.1м"]
      },
      {
        id: "2",
        name: "Roof Top Tent Expedition",
        price: "3,500,000₮",
        description: "Машины дээвэрт угсардаг майхан. 2 минутанд нээгдэнэ. Хөвөгч материал.",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=400&fit=crop",
        specs: ["Багтаамж: 3 хүн", "Жин: 65кг", "Нээгдэх хурд: 2мин"]
      },
      {
        id: "3",
        name: "Camping Kitchen Setup",
        price: "1,200,000₮",
        description: "Зөөврийн гал тогоо. Газ, хөргөгч, угаалгын сав багтсан.",
        image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&h=400&fit=crop",
        specs: ["Газ: 2 ширхэг", "Хөргөгч: 40L", "Жин: 35кг"]
      }
    ]
  },
  {
    name: "King Shocks",
    slug: "king-shocks",
    url: "https://kingshocks.com/",
    description: "Дэлхийн №1 амортизатор үйлдвэрлэгч. Baja 1000, Dakar Rally-ийн ялагчид ашигладаг.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&h=400&fit=crop",
    logoColor: "#DC2626",
    products: [
      {
        id: "1",
        name: "King 2.5 Performance Shock",
        price: "850,000₮",
        description: "2.5 инчийн диаметртэй амортизатор. Remote reservoir-тай. Off-road болон хурдны замд.",
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&h=400&fit=crop",
        specs: ["Диаметр: 2.5 инч", "Урт: 12-16 инч", "Remote Reservoir"]
      },
      {
        id: "2",
        name: "King Coilover Racing Kit",
        price: "2,100,000₮",
        description: "Профессионал уралдааны coilover. 16 үе шаттай тохируулга. Баталгаа: 2 жил.",
        image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&h=400&fit=crop",
        specs: ["16 үе тохируулга", "2 жилийн баталгаа", "Racing сертификат"]
      },
      {
        id: "3",
        name: "King Bump Stop Kit",
        price: "450,000₮",
        description: "Hydraulic bump stop. Машины доод хэсгийг хамгаална. Уян хатан тохируулга.",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop",
        specs: ["Hydraulic", "Уян хатан", "Урт: 4 инч"]
      }
    ]
  },
  {
    name: "Method",
    slug: "method",
    url: "https://www.methodracewheels.com/",
    description: "Америкийн №1 уралдааны обуд үйлдвэрлэгч. Trophy Truck, Baja болон off-road-ын мэргэжилтнүүдийн сонголт.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&h=400&fit=crop",
    logoColor: "#2563EB",
    products: [
      {
        id: "1",
        name: "Method 312 HD Wheel",
        price: "1,200,000₮",
        description: "17 инчийн хөнгөн жинтэй уралдааны обуд. Beadlock технологи. 1500кг даац.",
        image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=600&h=400&fit=crop",
        specs: ["Хэмжээ: 17x9", "Даац: 1500кг", "Beadlock"]
      },
      {
        id: "2",
        name: "Method Race Beadlock",
        price: "1,800,000₮",
        description: "Бүрэн Beadlock обуд. Дугуйг хамгийн хэцүү нөхцөлд барина. Forged aluminum.",
        image: "https://images.unsplash.com/photo-1600712242805-5f1d720f5e3a?w=600&h=400&fit=crop",
        specs: ["Forged Aluminum", "Бүрэн Beadlock", "Жин: 12кг"]
      }
    ]
  },
  {
    name: "Venom Power Tires",
    slug: "venom-power-tires",
    url: "https://www.venompowertires.com/",
    description: "Trans America Tire компанийн премиум бренд. Даац өндөртэй, зуван дугуй.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=1200&h=400&fit=crop",
    logoColor: "#059669",
    products: [
      {
        id: "1",
        name: "Venom Terra Hunter XT",
        price: "980,000₮",
        description: "33x12.5R17 Mud Terrain. Агрессив tread хээ. Self-cleaning технологи.",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
        specs: ["Хэмжээ: 33x12.5R17", "Mud Terrain", "Load E"]
      },
      {
        id: "2",
        name: "Venom All Terrain PRO",
        price: "1,150,000₮",
        description: "35x12.5R17 All Terrain. 50,000 милийн баталгаа. Чимээгүй явалт.",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop",
        specs: ["Хэмжээ: 35x12.5R17", "50,000миль баталгаа", "All Terrain"]
      }
    ]
  },
  {
    name: "Predator tires",
    slug: "predator-tires",
    url: "https://www.predatortires.com/",
    description: "Trans America Tire компанийн хоёр дахь бренд. Илүү хямд үнэ, өндөр чанар.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=400&fit=crop",
    logoColor: "#7C3AED",
    products: [
      {
        id: "1",
        name: "Predator Mud Terrain",
        price: "920,000₮",
        description: "Агрессив Mud Terrain дугуй. Гүн tread хээ. Шавар, цасан замд идеал.",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
        specs: ["Mud Terrain", "Гүн tread", "Load E"]
      }
    ]
  },
  {
    name: "Airlift",
    slug: "airlift",
    url: "https://www.airliftcompany.com/",
    description: "Машины даацыг нэмэгдүүлэгч хийн нум үйлдвэрлэгч. 70+ жилийн туршлагатай.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200&h=400&fit=crop",
    logoColor: "#0891B2",
    products: [
      {
        id: "1",
        name: "Airlift 5000 Ultimate",
        price: "1,450,000₮",
        description: "5000 фунтын чадалтай хийн нум. Даацыг 2500кг хүртэл нэмнэ. Жолоодлогыг сайжруулна.",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&h=400&fit=crop",
        specs: ["Чадал: 5000lb", "Даац: +2500кг", "Багц"]
      }
    ]
  },
  {
    name: "Titan fuel tanks",
    slug: "titan-fuel-tanks",
    url: "https://titanfueltanks.info/",
    description: "Цэргийн зориулалттай нэмэлт түлшний бак үйлдвэрлэгч. Алюминий, бат бөх.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1200&h=400&fit=crop",
    logoColor: "#EA580C",
    products: [
      {
        id: "1",
        name: "Titan 150L Extended Tank",
        price: "2,800,000₮",
        description: "150 литрийн нэмэлт бак. Алюминий. Усны хамгаалалттай. Бүх SUV-д тохирно.",
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&h=400&fit=crop",
        specs: ["Багтаамж: 150L", "Материал: Алюминий", "Усны хамгаалалт"]
      }
    ]
  },
  {
    name: "Timbren",
    slug: "timbren",
    url: "https://timbren.com/",
    description: "Канадын бат бөх Bump Stop үйлдвэрлэгч. Идэвхтэй амортизатор систем.",
    country: "🇨🇦 Канад",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&h=400&fit=crop",
    logoColor: "#CA8A04",
    products: [
      {
        id: "1",
        name: "Timbren Active Off-Road",
        price: "650,000₮",
        description: "Идэвхтэй Bump Stop. Уян хатан резин. Off-road-д зориулсан.",
        image: "https://images.unsplash.com/photo-1600712242805-5f1d720f5e3a?w=600&h=400&fit=crop",
        specs: ["Идэвхтэй", "Уян хатан", "Off-road"]
      }
    ]
  },
  {
    name: "Wild Land",
    slug: "wild-land",
    url: "https://www.iwildland.com/",
    description: "Аяллын хэрэгсэл, майхан үйлдвэрлэгч. Байгальд ээлтэй материал.",
    country: "🇨🇳 Хятад",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&h=400&fit=crop",
    logoColor: "#16A34A",
    products: [
      {
        id: "1",
        name: "Wild Land Roof Tent XL",
        price: "2,200,000₮",
        description: "Том хэмжээний дээврийн майхан. 3-4 хүн. 5 минутанд угсардана.",
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&h=400&fit=crop",
        specs: ["Багтаамж: 3-4 хүн", "Угсралт: 5мин", "Жин: 85кг"]
      }
    ]
  },
  {
    name: "JUSN design",
    slug: "jusn-design",
    url: "https://www.jusnusa.com/",
    description: "Автомашины ачааны тоноглол, тэвш үйлдвэрлэгч. Хөнгөн жин, бат бөх.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&h=400&fit=crop",
    logoColor: "#9333EA",
    products: [
      {
        id: "1",
        name: "JUSN Cargo Pro",
        price: "1,100,000₮",
        description: "Хөнгөн жинтэй ачааны тэвш. 300кг даац. Усны хамгаалалттай.",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
        specs: ["Даац: 300кг", "Усны хамгаалалт", "Хөнгөн жин"]
      }
    ]
  },
  {
    name: "OPTIMA",
    slug: "optima",
    url: "https://www.optimabatteries.com/",
    description: "Дэлхийн шилдэг AGM баттери. Гүн цэнэглэлт, урт наслалт.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&h=400&fit=crop",
    logoColor: "#FACC15",
    products: [
      {
        id: "1",
        name: "OPTIMA YellowTop D34",
        price: "850,000₮",
        description: "YellowTop AGM баттери. 55Ah. Гүн цэнэглэлт. 3 жилийн баталгаа.",
        image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&h=400&fit=crop",
        specs: ["Хүчин чадал: 55Ah", "Гүн цэнэглэлт", "3 жил баталгаа"]
      }
    ]
  },
  {
    name: "WARN",
    slug: "warn",
    url: "https://international.warn.com/",
    description: "Дэлхийн №1 Winch үйлдвэрлэгч. 70+ жилийн туршлага. Цэргийн стандарт.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=1200&h=400&fit=crop",
    logoColor: "#DC2626",
    products: [
      {
        id: "1",
        name: "WARN VR Evo 12-S",
        price: "3,500,000₮",
        description: "12000 фунтын цахилгаан winch. Синтетик олс. Усны хамгаалалт IP68.",
        image: "https://images.unsplash.com/photo-1600712242805-5f1d720f5e3a?w=600&h=400&fit=crop",
        specs: ["Чадал: 12000lb", "Синтетик олс", "IP68"]
      }
    ]
  },
  {
    name: "FOX shocks",
    slug: "fox-shocks",
    url: "https://ridefox.com/",
    description: "Уралдааны спорт амортизатор. Motocross, Trophy Truck, Off-road.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&h=400&fit=crop",
    logoColor: "#EA580C",
    products: [
      {
        id: "1",
        name: "FOX 2.0 Performance Elite",
        price: "1,350,000₮",
        description: "2.0 инчийн амортизатор. Performance Elite сери. Remote reservoir.",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop",
        specs: ["2.0 инч", "Performance Elite", "Remote Reservoir"]
      }
    ]
  },
  {
    name: "T-max",
    slug: "t-max",
    url: "https://www.tmax.biz/en/",
    description: "Оффроуд хэрэгсэл үйлдвэрлэгч. Winch, татлага, дюкрат.",
    country: "🇨🇳 Хятад",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1600712242805-5f1d720f5e3a?w=1200&h=400&fit=crop",
    logoColor: "#2563EB",
    products: [
      {
        id: "1",
        name: "T-Max EW-9500",
        price: "1,800,000₮",
        description: "9500 фунтын цахилгаан winch. Удирдлагын хөтөч. 12V.",
        image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=600&h=400&fit=crop",
        specs: ["Чадал: 9500lb", "12V", "Удирдлагын хөтөч"]
      }
    ]
  },
  {
    name: "Fenix 4x4 accessories",
    slug: "fenix-4x4",
    url: "",
    description: "4x4 дагалдах хэрэгсэл үйлдвэрлэгч. Recovery, татлага, тоноглол.",
    country: "🇨🇳 Хятад",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=400&fit=crop",
    logoColor: "#6B7280",
    products: [
      {
        id: "1",
        name: "Fenix Recovery Pro Kit",
        price: "450,000₮",
        description: "Бүрэн recovery багц. Олс, блок, шаантах, бээлий.",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
        specs: ["Recovery багц", "Олс: 10м", "Блок: 8тн"]
      }
    ]
  },
  {
    name: "BDS suspension",
    slug: "bds-suspension",
    url: "https://bds-suspension.com/",
    description: "Машины өндөрлөгч багц үйлдвэрлэгч. Lifetime баталгаа.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    bannerImage: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200&h=400&fit=crop",
    logoColor: "#059669",
    products: [
      {
        id: "1",
        name: "BDS 4 Inch Lift Kit",
        price: "3,200,000₮",
        description: "4 инчийн өндөрлөгч багц. Бүх шаардлагатай эд анги. Lifetime баталгаа.",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&h=400&fit=crop",
        specs: ["Өндөр: 4 инч", "Багц", "Lifetime баталгаа"]
      }
    ]
  },
  {
    name: "Loo Seal",
    slug: "loo-seal",
    url: "https://tomtur.de/",
    description: "Герман усгүй нойл. Био задрал. Байгальд ээлтэй.",
    country: "🇩🇪 Герман",
    category: "camping",
    bannerImage: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=1200&h=400&fit=crop",
    logoColor: "#16A34A",
    products: [
      {
        id: "1",
        name: "Loo Seal Portable",
        price: "650,000₮",
        description: "Зөөврийн усгүй нойл. Био задрал. 50 удаа ашиглах багтаамж.",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=400&fit=crop",
        specs: ["Усгүй", "Био задрал", "50 удаа"]
      }
    ]
  }
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brandsData.find(brand => brand.slug === slug);
}

export function getAllBrands(): Brand[] {
  return brandsData;
}
