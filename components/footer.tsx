export default function Footer() {
  return (
    <footer className="bg-gray-400 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Padu.in</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Fashion terbaik untuk wanita Indonesia. 
              Temukan gaya terbaikmu dengan harga terjangkau.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">Women's Clothing</a></li>
              <li><a href="#" className="hover:text-white">Men's Fashion</a></li>
              <li><a href="#" className="hover:text-white">Kids</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white">Returns</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Stay Updated</h3>
            <p className="text-sm mb-4 text-gray-700">Dapatkan promo dan update terbaru</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email kamu" 
                className="bg-gray-500 text-white px-4 py-3 rounded-l-lg focus:outline-none text-sm w-full"
              />
              <button className="bg-gray-600 hover:bg-gray-700 px-6 rounded-r-lg font-medium">
                Kirim
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-700">
          © 2026 Padu.in - All Rights Reserved
        </div>
      </div>
    </footer>
  );
}