

// import { useEffect, useState } from 'react'
// import api from '../api/axios'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useCart } from '../context/CartContext'
 
// const Cart = () => {
//   const { user } = useAuth()
//   const { cart, loadCart } = useCart()
//   const [loading, setLoading] = useState(true)
//   const navigate = useNavigate()
 
//   useEffect(() => {
//     if (!user) { setLoading(false); return }
//     const init = async () => { await loadCart(); setLoading(false) }
//     init()
//   }, [user])
 
//   const removeItem = async (productId) => {
//     try {
//       await api.post(`/cart/remove`, { productId })
//       await loadCart()
//     } catch (error) {
//       console.error('Remove error:', error)
//     }
//   }
 
//   const updateQty = async (productId, quantity) => {
//     try {
//       if (quantity <= 0) return removeItem(productId)
//       await api.post(`/cart/update`, { productId, quantity })
//       await loadCart()
//     } catch (error) {
//       console.error('Update error:', error)
//     }
//   }
 
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500">Loading your cart...</p>
//         </div>
//       </div>
//     )
//   }
 
//   if (!cart?.items || cart.items.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
//         <div className="text-center">
//           <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5">
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
//             </svg>
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
//           <p className="text-gray-500 text-sm mb-6">Looks like you haven't added anything yet.</p>
//           <button
//             onClick={() => navigate('/')}
//             className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm"
//           >
//             Continue Shopping
//           </button>
//         </div>
//       </div>
//     )
//   }
 
//   const total = cart.items.reduce(
//     (sum, item) => sum + (item.productId?.price || 0) * item.quantity, 0
//   )
//   const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)
 
//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-6">
//       <div className="max-w-4xl mx-auto">
 
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-2xl font-extrabold text-gray-900">Shopping Cart</h1>
//           <p className="text-sm text-gray-500 mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''} in your cart</p>
//         </div>
 
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
 
//           {/* Cart Items */}
//           <div className="lg:col-span-2 space-y-3">
//             {cart.items.map((item) => (
//               <div
//                 key={item._id}
//                 className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-4 items-center"
//               >
//                 {/* Product Image */}
//                 <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
//                   <img
//                     src={item.productId?.image || 'https://via.placeholder.com/80'}
//                     alt={item.productId?.name}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
 
//                 {/* Details */}
//                 <div className="flex-1 min-w-0">
//                   <h2 className="font-semibold text-gray-800 text-sm leading-snug truncate">
//                     {item.productId?.name || 'Product'}
//                   </h2>
//                   <p className="text-blue-600 font-bold text-base mt-1">
//                     ₹{(item.productId?.price || 0).toLocaleString()}
//                   </p>
//                 </div>
 
//                 {/* Quantity Controls */}
//                 <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 shrink-0">
//                   <button
//                     onClick={() => updateQty(item.productId?._id, item.quantity - 1)}
//                     className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm font-bold text-sm"
//                   >
//                     −
//                   </button>
//                   <span className="w-7 text-center text-sm font-semibold text-gray-800">
//                     {item.quantity}
//                   </span>
//                   <button
//                     onClick={() => updateQty(item.productId?._id, item.quantity + 1)}
//                     className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors shadow-sm font-bold text-sm"
//                   >
//                     +
//                   </button>
//                 </div>
 
//                 {/* Remove */}
//                 <button
//                   onClick={() => removeItem(item.productId?._id)}
//                   className="ml-1 p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors shrink-0"
//                   title="Remove"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                     <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                   </svg>
//                 </button>
//               </div>
//             ))}
//           </div>
 
//           {/* Order Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
//               <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>
 
//               <div className="space-y-3 text-sm">
//                 <div className="flex justify-between text-gray-600">
//                   <span>Subtotal ({itemCount} items)</span>
//                   <span>₹{total.toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Delivery</span>
//                   <span className="text-green-600 font-medium">Free</span>
//                 </div>
//                 <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
//                   <span>Total</span>
//                   <span>₹{total.toLocaleString()}</span>
//                 </div>
//               </div>
 
//               <button
//                 onClick={() => navigate('/checkout-address')}
//                 className="mt-6 w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 flex items-center justify-center gap-2"
//               >
//                 Proceed to Checkout
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
 
//               <button
//                 onClick={() => navigate('/')}
//                 className="mt-3 w-full text-sm text-gray-500 hover:text-blue-600 transition-colors py-2"
//               >
//                 ← Continue Shopping
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
 
// export default Cart

import { useEffect, useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { user } = useAuth()
  const { cart, loadCart } = useCart()
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) { setLoading(false); return }
    const init = async () => { await loadCart(); setLoading(false) }
    init()
  }, [user])

  const removeItem = async (productId) => {
    try {
      await api.post(`/cart/remove`, { productId })
      await loadCart()
    } catch (error) { console.error('Remove error:', error) }
  }

  const updateQty = async (productId, quantity) => {
    try {
      if (quantity <= 0) return removeItem(productId)
      await api.post(`/cart/update`, { productId, quantity })
      await loadCart()
    } catch (error) { console.error('Update error:', error) }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center transition-colors">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading your cart...</p>
        </div>
      </div>
    )
  }

  if (!cart?.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-6 transition-colors">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Looks like you haven't added anything yet.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  const total = cart.items.reduce((sum, item) => sum + (item.productId?.price || 0) * item.quantity, 0)
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-6 transition-colors duration-200">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Shopping Cart</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''} in your cart</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.items.map((item) => (
              <div key={item._id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-4 flex gap-4 items-center">

                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-700 shrink-0">
                  <img
                    src={item.productId?.image || 'https://via.placeholder.com/80'}
                    alt={item.productId?.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-snug truncate">
                    {item.productId?.name || 'Product'}
                  </h2>
                  <p className="text-blue-600 dark:text-blue-400 font-bold text-base mt-1">
                    ₹{(item.productId?.price || 0).toLocaleString()}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-xl p-1 shrink-0">
                  <button
                    onClick={() => updateQty(item.productId?._id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors shadow-sm font-bold text-sm"
                  >−</button>
                  <span className="w-7 text-center text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.productId?._id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 transition-colors shadow-sm font-bold text-sm"
                  >+</button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.productId?._id)}
                  className="ml-1 p-2 rounded-xl text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors shrink-0"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Delivery</span>
                  <span className="text-green-600 dark:text-green-400 font-medium">Free</span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex justify-between font-bold text-gray-900 dark:text-white text-base">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout-address')}
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <button
                onClick={() => navigate('/')}
                className="mt-3 w-full text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-2"
              >
                ← Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart