import { Link } from 'react-router-dom'

export default function Header({ cartCount }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-3xl font-bold text-primary">
          ShopFlow
        </Link>
        
        <nav className="hidden md:flex gap-8">
          <Link to="/" className="text-gray-700 hover:text-primary transition">
            Home
          </Link>
          <a href="#" className="text-gray-700 hover:text-primary transition">
            Categories
          </a>
          <a href="#" className="text-gray-700 hover:text-primary transition">
            Deals
          </a>
          <a href="#" className="text-gray-700 hover:text-primary transition">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search products..."
            className="hidden sm:block px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          />
          <Link to="/cart" className="relative">
            <button className="text-2xl text-primary hover:text-red-700 transition">
              🛒
            </button>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
