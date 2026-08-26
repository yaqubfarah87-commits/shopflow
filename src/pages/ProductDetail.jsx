import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'

export default function ProductDetail({ addToCart }) {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/" className="text-primary hover:underline mt-4">
          Back to Shopping
        </Link>
      </div>
    )
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <main className="min-h-screen bg-light py-12">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/" className="text-primary hover:underline mb-8 inline-block">
          ← Back to Shopping
        </Link>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image */}
            <div className="flex items-center justify-center bg-gray-100 rounded-lg">
              <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
            </div>

            {/* Info */}
            <div>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="text-yellow-400">⭐ {product.rating}</div>
                <span className="text-gray-600">({Math.floor(Math.random() * 500) + 50} reviews)</span>
              </div>

              <div className="mb-6">
                <p className="text-4xl font-bold text-primary">${product.price}</p>
                {product.originalPrice && (
                  <p className="text-gray-500 line-through text-lg">
                    ${product.originalPrice}
                  </p>
                )}
              </div>

              <p className="text-gray-700 text-lg mb-8">
                {product.description}
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                <p className="text-blue-900">✅ In Stock • Free Shipping on Orders Over $50</p>
              </div>

              <button
                onClick={() => {
                  addToCart(product)
                  alert('Added to cart!')
                }}
                className="btn-primary w-full text-lg py-3 mb-4"
              >
                Add to Cart
              </button>

              <button className="btn-secondary w-full text-lg py-3">
                Buy Now
              </button>

              <div className="mt-8 border-t pt-8">
                <h3 className="font-bold text-lg mb-4">Product Details</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Category:</strong> {product.category}</li>
                  <li><strong>SKU:</strong> SHOP{product.id}</li>
                  <li><strong>Warranty:</strong> 1 Year</li>
                  <li><strong>Delivery:</strong> 2-5 Business Days</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{p.name}</h3>
                    <p className="text-primary font-bold text-2xl mt-2">${p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
