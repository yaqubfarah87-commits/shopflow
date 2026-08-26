import { useLocation, Link } from 'react-router-dom'

export default function OrderConfirmation() {
  const location = useLocation()
  const state = location.state || {
    orderNumber: 'ORD-123456',
    total: 0,
    customerName: 'Customer'
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-2xl p-12 text-center border-4 border-orange-400">
          <div className="text-9xl mb-6 animate-bounce">🐵</div>
          
          <h1 className="text-6xl font-black text-orange-600 mb-2">
            BIG MONKEY!
          </h1>
          
          <div className="text-5xl mb-8">🐵 🐵 🐵</div>
          
          <p className="text-2xl text-gray-700 mb-8 font-bold">
            Thank you for your purchase, {state.customerName}!
          </p>

          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-8 mb-8 text-left border-2 border-orange-300">
            <h2 className="font-black text-xl mb-6 text-orange-700">Order Details</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-lg">
                <span className="font-bold">Order Number:</span>
                <span className="text-orange-600 font-bold">{state.orderNumber}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="font-bold">Total Amount:</span>
                <span className="text-orange-600 font-black text-2xl">${state.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="font-bold">Status:</span>
                <span className="bg-green-200 text-green-800 px-4 py-2 rounded-full font-bold">
                  Processing
                </span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="font-bold">Estimated Delivery:</span>
                <span className="font-bold">2-5 Business Days</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-100 border-4 border-blue-400 rounded-lg p-6 mb-8">
            <p className="text-blue-900 text-lg font-bold">
              📧 A confirmation email has been sent to your email address with tracking information.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <p className="text-gray-700 text-lg font-semibold">
              You can track your order status in your account dashboard.
            </p>
            
            <div className="flex gap-4 mt-8">
              <Link to="/" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg flex-1 text-center text-lg">
                Continue Shopping
              </Link>
              <button className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg flex-1 text-lg">
                Track Order
              </button>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t-4 border-orange-300">
            <h3 className="font-black text-xl mb-4 text-orange-700">Need Help?</h3>
            <p className="text-gray-700 mb-2 font-semibold">
              If you have any questions about your order, please contact our customer support team.
            </p>
            <p className="text-orange-600 font-bold text-lg">support@shopflow.com • 1-800-SHOP-FLOW</p>
          </div>

          <div className="mt-12 text-6xl">
            🐵🎉🐵🎉🐵
          </div>
        </div>
      </div>
    </main>
  )
}
