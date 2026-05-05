export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
}

export interface Brand {
  name: string;
  slug: string;
  url: string;
  description: string;
  country: string;
  category: string;
  products: Product[];
}

export const brandsData: Brand[] = [
  {
    name: "Forbes Camper",
    slug: "forbes-camper",
    url: "https://www.marketdirect.com.au/",
    description: "Австрали бренд. Австралийн бартаат замын аяллын чиргүүл үйлдвэрлэгч компани.",
    country: "🇦🇺 Австрали",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Off-Road Camper Trailer",
        price: "15,000,000₮",
        description: "Бартаат замд зориулсан чиргүүл. Усны хамгаалалттай, бат бөх.",
        image: "https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=Camper+Trailer"
      },
      {
        id: "2",
        name: "Roof Top Tent",
        price: "3,500,000₮",
        description: "Машины дээвэрт угсардаг майхан. Хялбар угсралт.",
        image: "https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=Roof+Tent"
      }
    ]
  },
  {
    name: "King Shocks",
    slug: "king-shocks",
    url: "https://kingshocks.com/",
    description: "АНУ бренд. Бартаат замд зориулсан амортизатор үйлдвэрлэгч. Дэлхийн №1 амортизатор гэж яддаг.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Performance Shock Absorber",
        price: "850,000₮",
        description: "Сайжруулсан амортизатор. Off-road болон хурдны замд зориулсан.",
        image: "https://via.placeholder.com/400x300/DC2626/FFFFFF?text=Shock+Absorber"
      },
      {
        id: "2",
        name: "Coilover Kit",
        price: "2,100,000₮",
        description: "Профессионал coilover багц. Өндөр тохируулга.",
        image: "https://via.placeholder.com/400x300/DC2626/FFFFFF?text=Coilover+Kit"
      }
    ]
  },
  {
    name: "Method",
    slug: "method",
    url: "https://www.methodracewheels.com/",
    description: "АНУ бренд. Бартаат замд зориулсан обуд үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Race Wheel 17inch",
        price: "1,200,000₮",
        description: "Уралдааны обуд 17 инч. Хөнгөн жин, бат бөх.",
        image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Race+Wheel"
      },
      {
        id: "2",
        name: "Beadlock Wheel",
        price: "1,800,000₮",
        description: "Beadlock технологитой обуд. Off-road-д идеал.",
        image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Beadlock+Wheel"
      }
    ]
  },
  {
    name: "Venom Power Tires",
    slug: "venom-power-tires",
    url: "https://www.venompowertires.com/",
    description: "АНУ бренд. Trans America Tire компанийн 2 бренд.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Mud Terrain Tire 33inch",
        price: "980,000₮",
        description: "33 инчийн шавар замын дугуй. Гүн tread хээтэй.",
        image: "https://via.placeholder.com/400x300/059669/FFFFFF?text=Mud+Tire"
      },
      {
        id: "2",
        name: "All Terrain Tire 35inch",
        price: "1,150,000₮",
        description: "35 инчийн бүх төрлийн замын дугуй. Тэсвэртэй.",
        image: "https://via.placeholder.com/400x300/059669/FFFFFF?text=All+Terrain"
      }
    ]
  },
  {
    name: "Predator tires",
    slug: "predator-tires",
    url: "https://www.predatortires.com/",
    description: "АНУ бренд. Trans America Tire компанийн 2 бренд.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Predator MT Tire",
        price: "920,000₮",
        description: "Predator Mud Terrain дугуй. Агрессив tread.",
        image: "https://via.placeholder.com/400x300/7C3AED/FFFFFF?text=Predator+MT"
      }
    ]
  },
  {
    name: "Airlift",
    slug: "airlift",
    url: "https://www.airliftcompany.com/",
    description: "АНУ бренд. Машины даацыг нэмэгдүүлэгч хийн нум үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Air Spring Kit",
        price: "1,450,000₮",
        description: "Хийн нум багц. Даацыг 5000 кг хүртэл нэмнэ.",
        image: "https://via.placeholder.com/400x300/0891B2/FFFFFF?text=Air+Spring"
      }
    ]
  },
  {
    name: "Titan fuel tanks",
    slug: "titan-fuel-tanks",
    url: "https://titanfueltanks.info/",
    description: "АНУ бренд. Цэргийн зориулалттай нэмэлт бак үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Extended Fuel Tank 150L",
        price: "2,800,000₮",
        description: "150 литрийн нэмэлт түлшний бак. Алюминий.",
        image: "https://via.placeholder.com/400x300/EA580C/FFFFFF?text=Fuel+Tank"
      }
    ]
  },
  {
    name: "Timbren",
    slug: "timbren",
    url: "https://timbren.com/",
    description: "Канад бренд. Авто машины даацыг нэмэгдүүлэгч Bump Stops үйлдвэрлэгч.",
    country: "🇨🇦 Канад",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Active Off-Road Bumpstops",
        price: "650,000₮",
        description: "Идэвхтэй Bump Stop. Off-road-д зориулсан.",
        image: "https://via.placeholder.com/400x300/CA8A04/FFFFFF?text=Bump+Stop"
      }
    ]
  },
  {
    name: "Wild Land",
    slug: "wild-land",
    url: "https://www.iwildland.com/",
    description: "Авто машины ачааны майхан болон аяллын хэрэгсэл үйлдвэрлэгч",
    country: "🇨🇳 Хятад",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Roof Tent XL",
        price: "2,200,000₮",
        description: "Том хэмжээний дээврийн майхан. 3-4 хүн.",
        image: "https://via.placeholder.com/400x300/16A34A/FFFFFF?text=Roof+Tent"
      }
    ]
  },
  {
    name: "JUSN design",
    slug: "jusn-design",
    url: "https://www.jusnusa.com/",
    description: "Авто машины ачааны тоноглол үйлдвэрлэгч компани",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Cargo Carrier",
        price: "1,100,000₮",
        description: "Ачааны тэвш. Хөнгөн жин, бат бөх.",
        image: "https://via.placeholder.com/400x300/9333EA/FFFFFF?text=Cargo+Carrier"
      }
    ]
  },
  {
    name: "OPTIMA",
    slug: "optima",
    url: "https://www.optimabatteries.com/",
    description: "Авто машины AGM баттери үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "YellowTop Battery",
        price: "850,000₮",
        description: "YellowTop AGM баттери. Гүн цэнэглэлт.",
        image: "https://via.placeholder.com/400x300/FACC15/000000?text=YellowTop"
      }
    ]
  },
  {
    name: "WARN",
    slug: "warn",
    url: "https://international.warn.com/",
    description: "АНУ бренд. Авто машины WINCH үйлдвэрлэгч компани",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "VR Evo Winch 12,000lb",
        price: "3,500,000₮",
        description: "12000 фунтын чадалтай winch. Усны хамгаалалттай.",
        image: "https://via.placeholder.com/400x300/DC2626/FFFFFF?text=Warn+Winch"
      }
    ]
  },
  {
    name: "FOX shocks",
    slug: "fox-shocks",
    url: "https://ridefox.com/",
    description: "Уралдааны унадаг дугуй, мотоцикл, авто машины спорт амортизатор үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Fox 2.0 Performance Shock",
        price: "1,350,000₮",
        description: "2.0 инчийн амортизатор. Performance сери.",
        image: "https://via.placeholder.com/400x300/EA580C/FFFFFF?text=Fox+Shock"
      }
    ]
  },
  {
    name: "T-max",
    slug: "t-max",
    url: "https://www.tmax.biz/en/",
    description: "Авто машины татлага, дюкрат зэрэг оффроуд хэрэгсэл үйлдвэрлэгч",
    country: "🇨🇳 Хятад",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Electric Winch 9500lb",
        price: "1,800,000₮",
        description: "9500 фунтын цахилгаан winch. Хялбар удирдлага.",
        image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=T-Max+Winch"
      }
    ]
  },
  {
    name: "Fenix 4x4 accessories",
    slug: "fenix-4x4",
    url: "",
    description: "Шинээр хөгжүүлэх гэж буй бренд",
    country: "🇨🇳 Хятад",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "4x4 Recovery Kit",
        price: "450,000₮",
        description: "4x4 татах багц. Олс, блок, шаантах.",
        image: "https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Recovery+Kit"
      }
    ]
  },
  {
    name: "BDS suspension",
    slug: "bds-suspension",
    url: "https://bds-suspension.com/",
    description: "Авто машины явах эд ангийн үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
    products: [
      {
        id: "1",
        name: "Lift Kit 4inch",
        price: "3,200,000₮",
        description: "4 инчийн өндөрлөгч багц. Бүх шаардлагатай эд анги.",
        image: "https://via.placeholder.com/400x300/059669/FFFFFF?text=Lift+Kit"
      }
    ]
  },
  {
    name: "Loo Seal",
    slug: "loo-seal",
    url: "https://tomtur.de/",
    description: "Герман бренд. Аялал болон агуйн хэрэглээнд зориулсан усгүй нойл.",
    country: "🇩🇪 Герман",
    category: "camping",
    products: [
      {
        id: "1",
        name: "Portable Toilet",
        price: "650,000₮",
        description: "Зөөврийн усгүй нойл. Био задрал. Аялалд зориулсан.",
        image: "https://via.placeholder.com/400x300/16A34A/FFFFFF?text=Portable+Toilet"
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
