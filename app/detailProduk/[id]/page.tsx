import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function page({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <>
        <Header />
    <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
            <div className="text-sm text-gray-500 mb-6">
                Home &gt; Women's Fashion  &gt; <span className="text-black">
                    produk
                </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="spaece-y-4">
                    <div className="aspect-square bg-pink-500 rounded-xl overflow-hidden">
                        <Image src="/images/download.jpg" 
                        alt="Product Image" 
                        width={500} height={500} 
                        className="w-full h-full object-cover" />
                    </div>
                    <div className="flex gap-3 mt-4">
                            <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/download.jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                             <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/baju (2).jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                             <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/download (3).jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                             <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/download (2).jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                            
                        
                    </div>
                </div>
                <div>
                    <h1 className="text-3xl font-semibold text-gray-900">Atasan wanita bahan katun premium -Cream</h1>

                    <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center">
                            <span className="text-yellow-500 text-xl">★★★★☆</span>
                            <span className="ml-2 text-gray-600">4.9</span>
                        </div>
                        <div className="text-gray-500">• 888 Penilaian</div>
                    </div>

                    <div className="mt-6">
                        <p className="text-4xl font-bold text-gray-900">Rp 150.990</p>
                    </div>

                    <div className="mt-8">
                        <p className="font-medium text-gray-700 mb-3">Warna</p>
                        <div className="flex gap-3">
                           <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/download.jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                            <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/download (2).jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                            <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/download (3).jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                            <div className="w-30 h-30 bg-pink-500 cursor-pointer  rounded-xl overflow-hidden">
                                <Image src={`/images/baju (2).jpg`} alt={`Product Image `} width={100} height={100} className="w-full h-full object-cover" />
                            </div>
                    </div>
                    </div>
                     <div className="mt-8">
              <p className="font-medium text-gray-700 mb-3">Ukuran</p>
              <div className="flex gap-3">
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    className="w-12 h-12 border border-gray-300 rounded-xl hover:border-black transition-all active:scale-95"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
              <div className="flex gap-4 mt-10">
              <button className="flex-1 border-2 border-black text-black font-semibold py-4 rounded-full hover:bg-gray-100 transition">
                Tambah Keranjang
              </button>
              <button className="flex-1 bg-black text-white font-semibold py-4 rounded-full hover:bg-gray-800 transition">
                Pesan Sekarang
              </button>
            </div>
              <div className="mt-12">
              <h2 className="font-semibold text-lg mb-4">Deskripsi</h2>
              <div className="text-gray-600 leading-relaxed text-[15px]">
                <p>
                  Atasan wanita dengan bahan katun premium yang nyaman dan adem.
                  Cocok untuk dipadukan dengan rok, jeans, atau celana pendek.
                </p>
                <p className="mt-4">
                  Detail:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Bahan: Katun Combed 30s</li>
                  <li>Model: Crop Top</li>
                  <li>Warna: Pink Cerah</li>
                  <li>Size: S, M, L, XL</li>
                  <li>Free ongkir Jabodetabek untuk pembelian di atas Rp 300.000</li>
                </ul>
              </div>
            </div>
            </div>
            </div>
            <div className="mt-20">
                <h2 className="text-2xl font-semibold mb-6">Similar products</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
                  <div className="aspect-square bg-pink-500 rounded-2xl  overflow-hidden hover:shadow-lg transition-all duration-300">
                                <Image src="/images/download (4).jpg" alt="Product Image" width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                                </div>
                                <div className="aspect-square bg-pink-500 rounded-2xl overflow-hidden mb-3">
                                <Image src="/images/download (5).jpg" alt="Product Image" width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                                </div>
                                <div className="aspect-square bg-pink-500 rounded-2xl overflow-hidden mb-3">
                                <Image src="/images/download (6).jpg" alt="Product Image" width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                                </div>
                                <div className="aspect-square bg-pink-500 rounded-2xl overflow-hidden mb-3">
                                <Image src="/images/download (7).jpg" alt="Product Image" width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                                </div>
                                <div>
                                    <p className="font-medium text-sm"> Atasan Cream</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-yellow-400 text-sm">★★★★☆</span>
                                        <span className="text-xs text-gray-500">(234)</span>
                                    </div>
                                    <p className="font-semibold mt-1">Rp 129.000</p>
                                </div>
                             <div>
                                    <p className="font-medium text-sm"> Dress Cream</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-yellow-400 text-sm">★★★★☆</span>
                                        <span className="text-xs text-gray-500">(234)</span>
                                    </div>
                                    <p className="font-semibold mt-1">Rp 265.000</p>
                                </div>
                             <div>
                                    <p className="font-medium text-sm"> Rok Layer</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-yellow-400 text-sm">★★★★☆</span>
                                        <span className="text-xs text-gray-500">(234)</span>
                                    </div>
                                    <p className="font-semibold mt-1">Rp 253.560</p>
                                </div>
                             <div>
                                    <p className="font-medium text-sm"> Rok Span</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-yellow-400 text-sm">★★★★☆</span>
                                        <span className="text-xs text-gray-500">(234)</span>
                                    </div>
                                    <p className="font-semibold mt-1">Rp 189.900</p>
                                </div>
                            
                        </div>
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
            </div>
        </div>
      
  
        <Footer />
    </>
  );
}