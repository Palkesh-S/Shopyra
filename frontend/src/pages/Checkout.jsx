// import { useState, useEffect } from 'react'
// import api from '../api/axios'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// const Checkout = () => {
//   const { user } = useAuth()
//   const navigate = useNavigate()
//   const [addresses, setAddresses] = useState([])
//   const [cart, setCart] = useState(null)
//   const [selectedAddress, setSelectedAddress] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [placing, setPlacing] = useState(false)

//   useEffect(() => {
//     if (!user) { navigate('/login'); return }
//     const fetchData = async () => {
//       try {
//         const cartRes = await api.get(`/cart`)
//         const addressRes = await api.get(`/address`)
//         setCart(cartRes.data)
//         setAddresses(addressRes.data.data)
//       } catch (err) {
//         console.error(err)
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchData()
//   }, [user])

//   if (loading || !cart) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500">Loading checkout...</p>
//         </div>
//       </div>
//     )
//   }

//   const total = cart.items?.reduce(
//     (sum, i) => sum + (i.productId?.price || 0) * i.quantity, 0
//   )

//   const placeOrder = async () => {
//     if (!selectedAddress) { alert('Please select an address'); return }
//     try {
//       setPlacing(true)
//       const res = await api.post('/order/place-order', { address: selectedAddress })
//       navigate(`/order-success/${res.data.order._id}`)
//     } catch (err) {
//       console.error(err)
//       alert('Failed to place order')
//     } finally {
//       setPlacing(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-6">
//       <div className="max-w-4xl mx-auto">

//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-2xl font-extrabold text-gray-900">Checkout</h1>
//           <p className="text-sm text-gray-500 mt-1">Step 2 of 2 — Confirm your address and place order</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//           {/* Address Selection */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//               <div className="flex justify-between items-center mb-5">
//                 <h2 className="text-base font-bold text-gray-900">Select Delivery Address</h2>
//                 <button
//                   onClick={() => navigate('/checkout-address')}
//                   className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                     <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
//                   </svg>
//                   Add New
//                 </button>
//               </div>

//               {addresses.length === 0 ? (
//                 <div className="text-center py-10">
//                   <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                     </svg>
//                   </div>
//                   <p className="text-gray-600 font-medium text-sm">No addresses saved yet</p>
//                   <button
//                     onClick={() => navigate('/checkout-address')}
//                     className="mt-3 text-sm text-blue-600 font-semibold hover:underline"
//                   >
//                     Add an address →
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-3">
//                   {addresses.map((address) => {
//                     const isSelected = selectedAddress?._id === address._id
//                     return (
//                       <div
//                         key={address._id}
//                         onClick={() => setSelectedAddress(address)}
//                         className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
//                           isSelected
//                             ? 'border-blue-500 bg-blue-50 shadow-sm'
//                             : 'border-gray-100 bg-gray-50 hover:border-gray-300'
//                         }`}
//                       >
//                         <div className="flex items-start gap-3">
//                           {/* Radio dot */}
//                           <div className={`w-4 h-4 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
//                             isSelected ? 'border-blue-500' : 'border-gray-300'
//                           }`}>
//                             {isSelected && <div className="w-2 h-2 rounded-full bg-blue-500" />}
//                           </div>
//                           <div>
//                             <p className="font-semibold text-sm text-gray-900">{address.fullName}</p>
//                             <p className="text-sm text-gray-500 mt-0.5">{address.phoneNumber}</p>
//                             <p className="text-sm text-gray-600 mt-0.5">
//                               {address.addressLine}, {address.city}, {address.state} - {address.pincode}
//                             </p>
//                           </div>
//                           {isSelected && (
//                             <span className="ml-auto bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full shrink-0">
//                               Selected
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     )
//                   })}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Order Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
//               <h2 className="text-base font-bold text-gray-900 mb-4">Order Summary</h2>

//               {/* Items */}
//               <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
//                 {cart.items?.map((item) => (
//                   <div key={item._id} className="flex justify-between text-sm text-gray-600">
//                     <span className="truncate pr-2">{item.productId?.name} × {item.quantity}</span>
//                     <span className="shrink-0">₹{((item.productId?.price || 0) * item.quantity).toLocaleString()}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
//                 <div className="flex justify-between text-gray-600">
//                   <span>Delivery</span>
//                   <span className="text-green-600 font-medium">Free</span>
//                 </div>
//                 <div className="flex justify-between font-bold text-gray-900 text-base pt-1">
//                   <span>Total</span>
//                   <span>₹{total?.toLocaleString()}</span>
//                 </div>
//               </div>

//               <button
//                 onClick={placeOrder}
//                 disabled={placing || !selectedAddress}
//                 className="mt-5 w-full bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-green-100 flex items-center justify-center gap-2"
//               >
//                 {placing ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                     Placing Order...
//                   </>
//                 ) : (
//                   <>
//                     Place Order
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//                     </svg>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Checkout

import { useState, useEffect } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Checkout = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [addresses, setAddresses] = useState([])
  const [cart, setCart] = useState(null)
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [loading, setLoading] = useState(true)
  const [placing, setPlacing] = useState(false)

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    const fetchData = async () => {
      try {
        const cartRes = await api.get(`/cart`)
        const addressRes = await api.get(`/address`)
        setCart(cartRes.data)
        setAddresses(addressRes.data.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [user])

  if (loading || !cart) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center transition-colors">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading checkout...</p>
        </div>
      </div>
    )
  }

  const total = cart.items?.reduce((sum, i) => sum + (i.productId?.price || 0) * i.quantity, 0)

  const placeOrder = async () => {
    if (!selectedAddress) { alert('Please select an address'); return }
    try {
      setPlacing(true)
      const res = await api.post('/order/place-order', { address: selectedAddress })
      navigate(`/order-success/${res.data.order._id}`)
    } catch (err) {
      console.error(err)
      alert('Failed to place order')
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-6 transition-colors duration-200">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Checkout</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Step 2 of 2 — Confirm your address and place order</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Address Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Select Delivery Address</h2>
                <button
                  onClick={() => navigate('/checkout-address')}
                  className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Add New
                </button>
              </div>

              {addresses.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium text-sm">No addresses saved yet</p>
                  <button onClick={() => navigate('/checkout-address')} className="mt-3 text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    Add an address →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((address) => {
                    const isSelected = selectedAddress?._id === address._id
                    return (
                      <div
                        key={address._id}
                        onClick={() => setSelectedAddress(address)}
                        className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-4 h-4 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'border-blue-500' : 'border-gray-300 dark:border-gray-500'}`}>
                            {isSelected && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-gray-900 dark:text-white">{address.fullName}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{address.phoneNumber}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                              {address.addressLine}, {address.city}, {address.state} - {address.pincode}
                            </p>
                          </div>
                          {isSelected && (
                            <span className="ml-auto bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-semibold px-2 py-0.5 rounded-full shrink-0">
                              Selected
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 sticky top-24">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">Order Summary</h2>

              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {cart.items?.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span className="truncate pr-2">{item.productId?.name} × {item.quantity}</span>
                    <span className="shrink-0">₹{((item.productId?.price || 0) * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Delivery</span>
                  <span className="text-green-600 dark:text-green-400 font-medium">Free</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 dark:text-white text-base pt-1">
                  <span>Total</span>
                  <span>₹{total?.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={placeOrder}
                disabled={placing || !selectedAddress}
                className="mt-5 w-full bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                {placing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    Place Order
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout