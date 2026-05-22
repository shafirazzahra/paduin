'use client';

import ProductCard from '@/components/productCard';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Search } from 'lucide-react';
import Link from 'next/link';

const products = [
  { id: 1, name: "Pakaian wanita terbaru", price: "Rp 159.990", rating: 5, image: "/images/download.jpg"},
  { id: 2, name: "Dress casual wanita", price: "Rp 120.000", rating: 5, image: "/images/baju.jpg" },
  { id: 3, name: "Blouse kantor wanita", price: "Rp 95.000", rating: 5, image: "/images/blouse.jpg" },
  { id: 4, name: "Tunik modern wanita", price: "Rp 135.000", rating: 5, image: "/images/download (1).jpg" },
];
const produk = [
  { id: 5, name: "Tunik lebaran", price: "Rp 150.000", rating: 5, image: "/images/amora.jpg" },
  { id: 6, name: "Cardigan Wanita", price: "Rp 120.000", rating: 5, image: "/images/cardigan.jpg" },
  { id: 7, name: "Celana jeans terbaru", price: "Rp 95.000", rating: 5, image: "/images/jeans.jpg" },
  { id: 8, name: "Kemeja kantor", price: "Rp 135.000", rating: 5, image: "/images/kemeja.jpg" },
];

export default function page() {
  return (
    <>
      <Header />


      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6">
          Padu.in &gt; Women's Clothing
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">Women's Clothing</h1>
        <div  className="text-gray-600 mb-8 text-md">
          <td className='p-'>Tops</td>
          <td className='p-3'>Outerwear</td>
          <td className='p-3'>Underwear</td>
          <td className='p-3'>Buttooms</td>
          <td className='p-3'>New arrivals</td>
        </div>
        
        {/* Filter & Sort */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-4">
            <button className="px-4 py-2 border border-gray-300 rounded-full">Category</button>
          </div>

          <div className="flex margin-left-auto gap-150">
            <div className="relative hidden md:block w-80">
              <input
                type="text"
                placeholder="Cari produk..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none"
              />
              <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
            </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Urutkan :</span>
            <select className="border border-gray-300 rounded-xl px-4 py-2 text-sm">
              <option>Terbaru</option>
              <option>Harga Terendah</option>
              <option>Harga Tertinggi</option>
              <option>Rating Tertinggi</option>
            </select>
          </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
           <Link href={`detailProduk/${product.id}`}>
            <ProductCard key={product.id} product={product} />
           </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <div className="flex gap-2">
            <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center">1</button>
            <button className="w-10 h-10 border border-black text-black rounded-full flex items-center justify-center">2</button>
            <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center">3</button>
            <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center">4</button>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 mt-4">
          Showing 12 of 120 product
        </div>

        {/* You May Also Like */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {produk.map((produk) => (
              <ProductCard key={produk.id} product={produk} />
            ))}
          </div>
        </div>

        {/* Women's Fashion Description */}
        <div className="mt-20 bg-gray-50 p-10 rounded-2xl ">
          <h3 className="text-xl font-semibold mb-6">Women's Fashion</h3>
          <div>
          <p className="text-gray-700 leading-relaxed text-spaiced mb-4">
           Penuhi koleksi gaya Anda dengan pilihan fashion wanita terbaik dari Padu.in. Dari desain elegan yang modern hingga tampilan kasual yang nyaman dipakai setiap hari, temukan beragam busana yang menawarkan perpaduan sempurna antara kualitas, gaya, dan kesederhanaan khas Padu.in. 
          </p>
          <p className="text-gray-700 leading-relaxed text-spaiced mb-4">
           Tingkatkan gaya harian Anda dengan pilihan t-shirt wanita yang menghadirikan desain klasik hingga motif tonal minimalis untuk tampilan yang lebih refined. Pilih atasan yang tak lekang oleh waktu-mulai dari sweatshirt cozy hingga sweater rajut hangat saat suhu mulai menurun. 
          </p>
          <p className="text-gray-700 leading-relaxed text-spaiced mb-4">
           Untuk gaya timeless khas Padu.in, pilih jaket luar dengan detail signature atau jeans denim dengan potongan slim, straight, atau relaxed. Dibuat dari bahan berkualitas untuk kenyamanan maksimal, koleksi denim kami dirancang cocok untuk berbagai bentuk tubuh. Temukan juga pilihan bawahan wanita, mulai dari wide-leg pants, rok modern, hingga sweatpants stylish yang memberikan sentuhan sleek pada tampilan Anda.
          </p>
           <p className="text-gray-700 leading-relaxed">
            Telusuri lebih banyak fashion wanita, baik gaya kasual maupun refined, di kategori women’s tops dan women’s bottoms kami—temukan busana modern yang selalu relevan sepanjang musim bersama Padu.in.
          </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

