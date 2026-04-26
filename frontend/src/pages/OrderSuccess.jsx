

import { useParams, useNavigate } from 'react-router-dom'

const OrderSuccess = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-6 py-12 transition-colors duration-200">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-lg shadow-gray-100 dark:shadow-none p-10 text-center">

          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 ring-8 ring-green-50 dark:ring-green-900/10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">
            Order Placed!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Your order has been confirmed and will be delivered shortly. Thank you for shopping with us!
          </p>

          {/* Divider */}
          <div className="border-t border-dashed border-gray-200 dark:border-gray-700 my-6" />

          {/* Order ID */}
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-widest mb-1.5">
              Order ID
            </p>
            <p className="font-mono text-sm text-gray-700 dark:text-gray-200 font-semibold break-all leading-relaxed">
              {id}
            </p>
          </div>

          {/* Order Status Timeline */}
          <div className="mt-6 space-y-3 text-left">
            {[
              { label: 'Order Confirmed',  done: true  },
              { label: 'Being Prepared',   done: false },
              { label: 'Out for Delivery', done: false },
              { label: 'Delivered',        done: false },
            ].map(({ label, done }, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  done ? 'bg-green-500 dark:bg-green-600' : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  {done ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-500" />
                  )}
                </div>
                <span className={
                  done
                    ? 'text-green-700 dark:text-green-400 font-semibold'
                    : 'text-gray-400 dark:text-gray-500'
                }>
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 dark:border-gray-700 my-6" />

          {/* CTA */}
          <button
            onClick={() => navigate('/')}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 dark:shadow-none flex items-center justify-center gap-2"
          >
            Continue Shopping
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom Note */}
        <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-5">
          A confirmation email has been sent to your registered address.
        </p>
      </div>
    </div>
  )
}

export default OrderSuccess