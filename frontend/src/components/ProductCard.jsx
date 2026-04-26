// import { Link } from 'react-router-dom'
 
// const ProductCard = ({ product, onAddToCart }) => {
//   return (
//     <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col">
 
//       {/* Image */}
//       <Link to={`/product/${product._id}`} className="block overflow-hidden bg-gray-50 aspect-square">
//         <img
//           src={product.image || 'https://via.placeholder.com/300'}
//           alt={product.name}
//           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
//         />
//       </Link>
 
//       {/* Info */}
//       <div className="p-4 flex flex-col flex-1">
//         <Link to={`/product/${product._id}`}>
//           <h2 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 hover:text-blue-600 transition-colors">
//             {product.name}
//           </h2>
//         </Link>
 
//         {/* Category Tag */}
//         {product.category && (
//           <span className="mt-1.5 inline-block text-[10px] font-medium text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full w-fit border border-blue-100">
//             {product.category}
//           </span>
//         )}
 
//         {/* Price */}
//         <div className="mt-3 flex items-baseline gap-1">
//           <span className="text-lg font-bold text-gray-900">₹{product.price?.toLocaleString()}</span>
//           {product.originalPrice && (
//             <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
//           )}
//         </div>
 
//         {/* Add to Cart */}
//         <button
//           onClick={() => onAddToCart(product._id)}
//           className="mt-4 w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 flex items-center justify-center gap-2"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//             <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
//           </svg>
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   )
// }
 
// export default ProductCard

import { Link } from 'react-router-dom'

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md dark:hover:shadow-gray-900/40 transition-all duration-300 overflow-hidden flex flex-col">

      {/* Image */}
      <Link to={`/product/${product._id}`} className="block overflow-hidden bg-gray-50 dark:bg-gray-700/50 aspect-square">
        <img
          src={product.image || 'https://via.placeholder.com/300'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product._id}`}>
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            {product.name}
          </h2>
        </Link>

        {product.category && (
          <span className="mt-1.5 inline-block text-[10px] font-medium text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full w-fit border border-blue-100 dark:border-blue-800/50">
            {product.category}
          </span>
        )}

        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            ₹{product.price?.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 dark:text-gray-500 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        <button
          onClick={() => onAddToCart(product._id)}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 dark:shadow-none flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard