import { Link } from 'react-router-dom'

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      <Link to={`/product/${product.id}`}>
        <div className="w-full h-48 bg-gray-200 overflow-hidden flex items-center justify-center">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition" />
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg text-gray-800 hover:text-primary transition">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-4">
          <div>
            <p className="text-2xl font-bold text-primary">
              ${product.price}
            </p>
            {product.originalPrice && (
              <p className="text-gray-500 line-through text-sm">
                ${product.originalPrice}
              </p>
            )}
          </div>
          <div className="text-yellow-400 text-sm">
            ⭐ {product.rating}
          </div>
        </div>
        
        <button
          onClick={() => onAddToCart(product)}
          className="btn-primary w-full mt-4"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
