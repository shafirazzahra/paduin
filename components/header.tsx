import { Search, Heart, ShoppingCart, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="border- shadow sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-4xl font-bold text-black">Padu.in</h1>
            
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#" className="hover:text-gray-500">Home</a>
              <a href="#" className="text-gray-500 font-medium">Deals</a>
              <a href="#" className="hover:text-gray-500">New Arrivals</a>
              <a href="#" className="hover:text-gray-500">Packages</a>
              <a href="#" className="hover:text-gray-500">Sign in</a>
            </nav>
          </div>

          
            <div className="relative hidden md:block w-80">
             <button className="px-6 py-2 border border-gray-300 rounded text-white bg-black">Sign up</button>
           

            <button className="p-2 hover:bg-gray-100 rounded-full"><Heart className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-gray-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full"><User className="w-5 h-5" /></button>
          </div>
        </div>
      </div>
    </header>
  );
}