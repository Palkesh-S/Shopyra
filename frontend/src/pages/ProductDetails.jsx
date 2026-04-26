

// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import api from '../api/axios'
// import { useAuth } from '../context/AuthContext'
// import { useCart } from '../context/CartContext'

// const ProductDetails = () => {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const { user } = useAuth()
//   const { loadCart } = useCart()
//   const [product, setProduct] = useState(null)
//   const [added, setAdded] = useState(false)

//   const loadProduct = async () => {
//     try {
//       const res = await api.get(`/products/${id}`)
//       setProduct(res.data.product)
//     } catch (error) {
//       console.error(error)
//     }
//   }

//   useEffect(() => { loadProduct() }, [id])

//   const addToCart = async () => {
//     if (!user) { navigate('/login'); return }
//     try {
//       await api.post('/cart/add', { productId: product._id })
//       await loadCart()
//       setAdded(true)
//       setTimeout(() => setAdded(false), 2000)
//     } catch (err) {
//       console.error(err)
//     }
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500">Loading product...</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-6">
//       <div className="max-w-5xl mx-auto">

//         {/* Breadcrumb */}
//         <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
//           <button onClick={() => navigate('/')} className="hover:text-blue-600 transition-colors">Home</button>
//           <span>/</span>
//           <span className="text-gray-600 font-medium truncate">{product.name}</span>
//         </div>

//         {/* Product Layout */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//           <div className="grid grid-cols-1 md:grid-cols-2">

//             {/* Image */}
//             <div className="bg-gray-50 flex items-center justify-center p-8 md:p-12 aspect-square md:aspect-auto">
//               <img
//                 src={product.image || 'https://via.placeholder.com/400'}
//                 alt={product.name}
//                 className="w-full max-w-sm h-auto object-contain rounded-xl hover:scale-105 transition-transform duration-500"
//               />
//             </div>

//             {/* Info */}
//             <div className="p-8 md:p-10 flex flex-col justify-between">
//               <div>
//                 {/* Category */}
//                 {product.category && (
//                   <span className="inline-block text-xs font-semibold text-blue-500 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-4">
//                     {product.category}
//                   </span>
//                 )}

//                 {/* Name */}
//                 <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
//                   {product.name}
//                 </h1>

//                 {/* Rating Placeholder */}
//                 <div className="flex items-center gap-2 mt-3">
//                   <div className="flex">
//                     {[...Array(5)].map((_, i) => (
//                       <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${i < 4 ? 'text-yellow-400' : 'text-gray-200'}`} viewBox="0 0 20 20" fill="currentColor">
//                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                       </svg>
//                     ))}
//                   </div>
//                   <span className="text-sm text-gray-500">(128 reviews)</span>
//                 </div>

//                 {/* Price */}
//                 <div className="mt-6 flex items-baseline gap-3">
//                   <span className="text-4xl font-extrabold text-gray-900">
//                     ₹{product.price?.toLocaleString()}
//                   </span>
//                   {product.originalPrice && (
//                     <>
//                       <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
//                       <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-lg">
//                         {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
//                       </span>
//                     </>
//                   )}
//                 </div>

//                 {/* Description */}
//                 {product.description && (
//                   <p className="mt-5 text-sm text-gray-600 leading-relaxed">
//                     {product.description}
//                   </p>
//                 )}

//                 {/* Highlights */}
//                 <div className="mt-6 space-y-2.5">
//                   {[
//                     { icon: '🚚', text: 'Free delivery on all orders' },
//                     { icon: '↩️', text: '7-day easy returns' },
//                     { icon: '🔒', text: 'Secure & safe payments' },
//                   ].map(({ icon, text }) => (
//                     <div key={text} className="flex items-center gap-2.5 text-sm text-gray-600">
//                       <span>{icon}</span>
//                       <span>{text}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* CTA Buttons */}
//               <div className="mt-8 flex flex-col sm:flex-row gap-3">
//                 <button
//                   onClick={addToCart}
//                   className={`flex-1 font-bold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm active:scale-95 ${
//                     added
//                       ? 'bg-green-600 text-white shadow-sm shadow-green-100'
//                       : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-100'
//                   }`}
//                 >
//                   {added ? (
//                     <>✓ Added to Cart</>
//                   ) : (
//                     <>
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
//                       </svg>
//                       Add to Cart
//                     </>
//                   )}
//                 </button>

//                 <button
//                   onClick={() => { addToCart(); setTimeout(() => navigate('/cart'), 300) }}
//                   className="flex-1 font-bold py-4 rounded-xl border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm active:scale-95"
//                 >
//                   Buy Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProductDetails

import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { loadCart } = useCart()
  const [product, setProduct] = useState(null)
  const [added, setAdded] = useState(false)

  const loadProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`)
      setProduct(res.data.product)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => { loadProduct() }, [id])

  const addToCart = async () => {
    if (!user) { navigate('/login'); return }
    try {
      await api.post('/cart/add', { productId: product._id })
      await loadCart()
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    } catch (err) {
      console.error(err)
    }
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center transition-colors">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading product...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-6 transition-colors duration-200">
      <div className="max-w-5xl mx-auto">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-8">
          <button
            onClick={() => navigate('/')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-gray-600 dark:text-gray-300 font-medium truncate">{product.name}</span>
        </div>

        {/* Product Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Image */}
            <div className="bg-gray-50 dark:bg-gray-700/40 flex items-center justify-center p-8 md:p-12 aspect-square md:aspect-auto">
              <img
                src={product.image || 'https://via.placeholder.com/400'}
                alt={product.name}
                className="w-full max-w-sm h-auto object-contain rounded-xl hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Info */}
            <div className="p-8 md:p-10 flex flex-col justify-between">
              <div>

                {/* Category Badge */}
                {product.category && (
                  <span className="inline-block text-xs font-semibold text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 px-3 py-1 rounded-full mb-4">
                    {product.category}
                  </span>
                )}

                {/* Name */}
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg"
                        className={`h-4 w-4 ${i < 4 ? 'text-yellow-400' : 'text-gray-200 dark:text-gray-600'}`}
                        viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">(128 reviews)</span>
                </div>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                    ₹{product.price?.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 dark:text-gray-500 line-through">
                        ₹{product.originalPrice}
                      </span>
                      <span className="text-sm font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-lg">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                {product.description && (
                  <p className="mt-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {product.description}
                  </p>
                )}

                {/* Highlights */}
                <div className="mt-6 space-y-2.5">
                  {[
                    { icon: '🚚', text: 'Free delivery on all orders' },
                    { icon: '↩️', text: '7-day easy returns' },
                    { icon: '🔒', text: 'Secure & safe payments' },
                  ].map(({ icon, text }) => (
                    <div key={text} className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                      <span>{icon}</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={addToCart}
                  className={`flex-1 font-bold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm active:scale-95 ${
                    added
                      ? 'bg-green-600 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-100 dark:shadow-none'
                  }`}
                >
                  {added ? (
                    <>✓ Added to Cart</>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
                      </svg>
                      Add to Cart
                    </>
                  )}
                </button>

                <button
                  onClick={() => { addToCart(); setTimeout(() => navigate('/cart'), 300) }}
                  className="flex-1 font-bold py-4 rounded-xl border-2 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 text-sm active:scale-95"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails