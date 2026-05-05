"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { useParams } from "next/navigation";
import { getBrandBySlug, getAllBrands } from "@/data/brands";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ExternalLink, 
  ShoppingCart, 
  Star, 
  Check,
  ChevronRight,
  Truck,
  Shield,
  Award
} from "lucide-react";

export default function BrandDetailPage() {
  const params = useParams();
  const brandName = params.brandName as string;
  const brand = getBrandBySlug(brandName);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!brand) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src={brand.bannerImage}
          alt={brand.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Брендүүд руу буцах
              </Link>
              
              <div className="flex items-end justify-between">
                <div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3">
                    {brand.name}
                  </h1>
                  <div className="flex items-center gap-4 text-white/90">
                    <span className="text-lg">{brand.country}</span>
                    <span className="w-1 h-1 bg-white/60 rounded-full"></span>
                    <span className="capitalize text-lg">{brand.category}</span>
                  </div>
                </div>
                
                {brand.url && (
                  <motion.a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="hidden sm:inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-colors"
                  >
                    Албан ёсны сайт
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Brand Info */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Description */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Брендийн танилцуулга</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{brand.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Truck className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Хүргэлт</div>
                    <div className="text-sm text-gray-500">7-14 хоног</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Shield className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Баталгаа</div>
                    <div className="text-sm text-gray-500">2-5 жил</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Award className="w-6 h-6 text-amber-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Чанар</div>
                    <div className="text-sm text-gray-500">OEM стандарт</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Products */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                  Бүтээгдэхүүнүүд
                  <span className="ml-3 text-lg font-normal text-gray-500">({brand.products.length})</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {brand.products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-900">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          4.9
                        </span>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                      
                      {/* Specs */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.specs.map((spec) => (
                          <span
                            key={spec}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            <Check className="w-3 h-3" />
                            {spec}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="text-2xl font-bold text-blue-600">
                          {product.price}
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
                        >
                          <ShoppingCart className="w-5 h-5" />
                          Сагслах
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-24 space-y-6"
            >
              {/* Brand Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-4"
                  style={{ backgroundColor: brand.logoColor }}
                >
                  {brand.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{brand.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{brand.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Улс</span>
                    <span className="font-medium">{brand.country}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Төрөл</span>
                    <span className="font-medium capitalize">{brand.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Бүтээгдэхүүн</span>
                    <span className="font-medium">{brand.products.length}</span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Бусад брендүүд</h3>
                <div className="space-y-2">
                  {getAllBrands()
                    .filter(b => b.slug !== brand.slug)
                    .slice(0, 5)
                    .map((b) => (
                      <Link
                        key={b.slug}
                        href={`/brands/${b.slug}`}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: b.logoColor }}
                          >
                            {b.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                            {b.name}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
