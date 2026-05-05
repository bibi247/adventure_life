"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Truck, Mountain, ChevronRight } from "lucide-react";
import { useInView } from "react-intersection-observer";

const automotiveBrands = [
  {
    name: "Forbes Camper",
    slug: "forbes-camper",
    url: "https://www.marketdirect.com.au/",
    description: "Австрали бренд. Австралийн бартаат замын аяллын чиргүүл үйлдвэрлэгч компани.",
    country: "🇦🇺 Австрали",
    category: "automotive",
  },
  {
    name: "King Shocks",
    slug: "king-shocks",
    url: "https://kingshocks.com/",
    description: "АНУ бренд. Бартаат замд зориулсан амортизатор үйлдвэрлэгч. Дэлхийн №1 амортизатор гэж яддаг. SUV болон PICK UP машинуудад зориулсан.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "Method",
    slug: "method",
    url: "https://www.methodracewheels.com/",
    description: "АНУ бренд. Бартаат замд зориулсан обуд үйлдвэрлэгч. Мөн бохон уралдааны машинуудад буюу SUV болон PICK UP автомашинуудад зориулсан.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "Venom Power Tires",
    slug: "venom-power-tires",
    url: "https://www.venompowertires.com/",
    description: "АНУ бренд. Trans America Tire компанийн 2 бренд. АНУ-ийн стандартаараа даац өндөртэй, зуван дугуй үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "Predator tires",
    slug: "predator-tires",
    url: "https://www.predatortires.com/",
    description: "АНУ бренд. Trans America Tire компанийн 2 бренд. АНУ-ийн стандартаараа даац өндөртэй, зуван дугуй үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "Airlift",
    slug: "airlift",
    url: "https://www.airliftcompany.com/",
    description: "АНУ бренд. Машины даацыг нэмэгдүүлэгч хийн нум үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "Titan fuel tanks",
    slug: "titan-fuel-tanks",
    url: "https://titanfueltanks.info/",
    description: "АНУ бренд. Цэргийн зориулалттай нэмэлт бак үйлдвэрлэгч үйлдвэр. тэр стандартаараа мөн SUV болон PICK UP машины нэмэлт бак үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "Timbren",
    slug: "timbren",
    url: "https://timbren.com/",
    description: "Канад бренд. Авто машины даацыг нэмэгдүүлэгч Bump Stops үйлдвэрлэгч.",
    country: "🇨🇦 Канад",
    category: "automotive",
  },
  {
    name: "Wild Land",
    slug: "wild-land",
    url: "https://www.iwildland.com/",
    description: "Авто машины ачааны майхан болон аяллын хэрэгсэл үйлдвэрлэгч",
    country: "🇨🇳 Хятад",
    category: "automotive",
  },
  {
    name: "JUSN design",
    slug: "jusn-design",
    url: "https://www.jusnusa.com/",
    description: "Авто машины ачааны тоноглол үйлдвэрлэгч компани",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "OPTIMA",
    slug: "optima",
    url: "https://www.optimabatteries.com/",
    description: "Авто машины AGM баттери үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "WARN",
    slug: "warn",
    url: "https://international.warn.com/",
    description: "АНУ бренд. Авто машины WINCH үйлдвэрлэгч компани",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "FOX shocks",
    slug: "fox-shocks",
    url: "https://ridefox.com/",
    description: "Уралдааны унадаг дугуй, мотоцикл, авто машины спорт амортизатор үйлдвэрлэгч. Мөн нийтийн хэрэглээний SUV болон PICK UP машинд амортизатор үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
  {
    name: "T-max",
    slug: "t-max",
    url: "https://www.tmax.biz/en/",
    description: "Авто машины татлага, дюкрат зэрэг оффроуд хэрэгсэл үйлдвэрлэгч",
    country: "🇨🇳 Хятад",
    category: "automotive",
  },
  {
    name: "Fenix 4x4 accessories",
    slug: "fenix-4x4",
    url: "",
    description: "Шинээр хөгжүүлэх гэж буй бренд",
    country: "🇨🇳 Хятад",
    category: "automotive",
  },
  {
    name: "BDS suspension",
    slug: "bds-suspension",
    url: "https://bds-suspension.com/",
    description: "Авто машины явах эд ангийн үйлдвэрлэгч.",
    country: "🇺🇸 АНУ",
    category: "automotive",
  },
];

const campingBrands = [
  {
    name: "Loo Seal",
    slug: "loo-seal",
    url: "https://tomtur.de/",
    description: "Герман бренд. Аялал болон агуйн хэрэглээнд зориулсан усгүй нойл. Бордоо болгон бас боловсруулдаг.",
    country: "🇩🇪 Герман",
    category: "camping",
  },
];

export default function BrandsSection() {
  const t = useTranslations("brands");
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 bg-gray-50" id="brands">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            {t("description")}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        {/* Categories */}
        <div className="space-y-16">
          {/* Automotive */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Truck className="w-6 h-6 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">{t("categories.automotive")}</h3>
              <span className="bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                {automotiveBrands.length} бренд
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {automotiveBrands.map((brand, index) => (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <Link href={`/brands/${brand.slug}`}>
                    <div className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer h-full">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {brand.name}
                          </h4>
                          <span className="text-sm text-gray-500">{brand.country}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        {brand.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-600 group-hover:underline">
                          Бүтээгдэхүүнүүдийг үзэх
                        </span>
                        {brand.url && (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.open(brand.url, '_blank');
                            }}
                            className="text-gray-400 hover:text-blue-600 transition-colors p-1"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Camping */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Mountain className="w-6 h-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">{t("categories.camping")}</h3>
              <span className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
                {campingBrands.length} бренд
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campingBrands.map((brand, index) => (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <Link href={`/brands/${brand.slug}`}>
                    <div className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer h-full">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                            {brand.name}
                          </h4>
                          <span className="text-sm text-gray-500">{brand.country}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        {brand.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-600 group-hover:underline">
                          Бүтээгдэхүүнүүдийг үзэх
                        </span>
                        {brand.url && (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.open(brand.url, '_blank');
                            }}
                            className="text-gray-400 hover:text-green-600 transition-colors p-1"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
