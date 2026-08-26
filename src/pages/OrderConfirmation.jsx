import { useLocation, Link } from 'react-router-dom'

export default function OrderConfirmation() {
  const location = useLocation()
  const state = location.state || {
    orderNumber: 'ORD-123456',
    total: 0,
    customerName: 'Customer'
  }

  return (
    <main className="min-h-screen bg-light py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            Order Confirmed!
          </h1>
          
          <p className="text-gray-600 text-lg mb-8">
            Thank you for your purchase, {state.customerName}!
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-bold text-lg mb-4">Order Details</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Order Number:</span>
                <span className="font-bold">{state.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-bold text-primary">${state.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Processing
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Delivery:</span>
                <span className="font-bold">2-5 Business Days</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-blue-900">
              📧 A confirmation email has been sent to your email address with tracking information.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-gray-600">
              You can track your order status in your account dashboard.
            </p>
            
            <div className="flex gap-4 mt-8">
              <Link to="/" className="btn-primary flex-1">
                Continue Shopping
              </Link>
              <button className="btn-secondary flex-1">
                Track Order
              </button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-bold text-lg mb-4">Need Help?</h3>
            <p className="text-gray-600 mb-2">
              If you have any questions about your order, please contact our customer support team.
            </p>
            <p className="text-primary font-semibold">support@shopflow.com • 1-800-SHOP-FLOW</p>
          </div>
        </div>
      </div>
    </main>
  )
}
