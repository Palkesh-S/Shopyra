// // import { useState, useEffect } from "react";
// // import api from "../api/axios";
// // import { Link, useNavigate } from "react-router-dom";
// // import { useAuth } from "../context/AuthContext";
// // import { useCart } from "../context/CartContext"; // ✅ NEW

// // const Home = () => {
// //     const { user } = useAuth();
// //     const { loadCart } = useCart(); // ✅ NEW
// //     const navigate = useNavigate();

// //     const [products, setProducts] = useState([]);
// //     const [search, setSearch] = useState("");
// //     const [category, setCategory] = useState("");

// //     const loadProducts = async () => {
// //         try {
// //             const res = await api.get(
// //                 `/products?search=${search}&category=${category}`
// //             );
// //             setProducts(res.data.products);
// //         } catch (error) {
// //             console.error(error);
// //         }
// //     };

// //     useEffect(() => {
// //         loadProducts();
// //     }, [search, category]);

// //     const addToCart = async (productId) => {
// //         if (!user) {
// //             alert("Please login first");
// //             navigate("/login");
// //             return;
// //         }

// //         try {
// //             await api.post(`/cart/add`, {
// //                 productId, // ✅ userId removed
// //             });

// //             // ✅ update cart globally
// //             await loadCart();

// //         } catch (error) {
// //             console.error("Add failed:", error);
// //         }
// //     };

// //     return (
// //         <div className="max-w-6xl mx-auto p-6">
// //             <h1 className="text-2xl font-bold mb-6">Products</h1>

// //             <input
// //                 placeholder="Search..."
// //                 value={search}
// //                 onChange={(e) => setSearch(e.target.value)}
// //                 className="border p-2 mb-4 w-full"
// //             />

// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// //                 {products.map((product) => (
// //                     <div key={product._id} className="border p-4 rounded">

// //                         <Link to={`/product/${product._id}`}>
// //                             <img
// //                                 src={product.image || "https://via.placeholder.com/150"}
// //                                 alt={product.name}
// //                                 className="h-32 w-full object-cover"
// //                             />

// //                             <h2>{product.name}</h2>
// //                             <p>₹{product.price}</p>
// //                         </Link>

// //                         <button
// //                             onClick={() => addToCart(product._id)}
// //                             className="bg-blue-500 text-white px-2 py-1 mt-2 w-full"
// //                         >
// //                             Add to Cart
// //                         </button>
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>
// //     );
// // };

// // export default Home;

// import { useState, useEffect } from 'react'
// import api from '../api/axios'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useCart } from '../context/CartContext'
// import ProductCard from '../components/ProductCard'
 
// const Home = () => {
//   const { user } = useAuth()
//   const { loadCart } = useCart()
//   const navigate = useNavigate()
//   const [products, setProducts] = useState([])
//   const [search, setSearch] = useState('')
//   const [category, setCategory] = useState('')
 
//   const loadProducts = async () => {
//     try {
//       const res = await api.get(`/products?search=${search}&category=${category}`)
//       setProducts(res.data.products)
//     } catch (error) {
//       console.error(error)
//     }
//   }
 
//   useEffect(() => {
//     loadProducts()
//   }, [search, category])
 
//   const addToCart = async (productId) => {
//     if (!user) {
//       alert('Please login first')
//       navigate('/login')
//       return
//     }
//     try {
//       await api.post(`/cart/add`, { productId })
//       await loadCart()
//     } catch (error) {
//       console.error('Add failed:', error)
//     }
//   }
 
//   return (
//     <div className="min-h-screen bg-gray-50">
 
//       {/* Hero / Search Banner */}
//       <div className="bg-gradient-to-br from-blue-600 to-blue-700 py-14 px-6">
//         <div className="max-w-3xl mx-auto text-center">
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
//             Find What You Love
//           </h1>
//           <p className="text-blue-100 text-sm mb-8">
//             Explore thousands of products, delivered to your door.
//           </p>
 
//           {/* Search Bar */}
//           <div className="flex items-center bg-white rounded-2xl shadow-lg overflow-hidden max-w-xl mx-auto">
//             <div className="pl-4 pr-2 text-gray-400">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//               </svg>
//             </div>
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="flex-1 py-3.5 px-2 text-sm text-gray-700 outline-none placeholder-gray-400"
//             />
//             <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3.5 transition-colors">
//               Search
//             </button>
//           </div>
//         </div>
//       </div>
 
//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-10">
 
//         {/* Filter + Count Row */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
//           <div>
//             <h2 className="text-xl font-bold text-gray-900">All Products</h2>
//             <p className="text-sm text-gray-500 mt-0.5">{products.length} items found</p>
//           </div>
 
//           {/* Category Filter */}
//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="text-sm border border-gray-200 rounded-xl px-4 py-2.5 bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm cursor-pointer"
//           >
//             <option value="">All Categories</option>
//             <option value="electronics">Electronics</option>
//             <option value="clothing">Clothing</option>
//             <option value="books">Books</option>
//             <option value="home">Home & Kitchen</option>
//             <option value="sports">Sports</option>
//           </select>
//         </div>
 
//         {/* Product Grid */}
//         {products.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-24 text-center">
//             <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//               </svg>
//             </div>
//             <h3 className="text-lg font-semibold text-gray-700">No products found</h3>
//             <p className="text-sm text-gray-400 mt-1">Try a different search term or category</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
//             {products.map((product) => (
//               <ProductCard
//                 key={product._id}
//                 product={product}
//                 onAddToCart={addToCart}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }
 
// export default Home

import { useState, useEffect } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
 
const Home = () => {
  const { user } = useAuth()
  const { loadCart } = useCart()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
 
  const loadProducts = async () => {
    try {
      const res = await api.get(`/products?search=${search}&category=${category}`)
      setProducts(res.data.products)
    } catch (error) {
      console.error(error)
    }
  }
 
  useEffect(() => { loadProducts() }, [search, category])
 
  const addToCart = async (productId) => {
    if (!user) { alert('Please login first'); navigate('/login'); return }
    try {
      await api.post(`/cart/add`, { productId })
      await loadCart()
    } catch (error) {
      console.error('Add failed:', error)
    }
  }
 
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
 
      {/* Hero / Search Banner */}
      <div className="bg-linear-to-br from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
            Find What You Love
          </h1>
          <p className="text-blue-100 text-sm mb-8">
            Explore thousands of products, delivered to your door.
          </p>
 
          {/* Search Bar */}
          <div className="flex items-center bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden max-w-xl mx-auto">
            <div className="pl-4 pr-2 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 py-3.5 px-2 text-sm text-gray-700 dark:text-gray-200 bg-transparent outline-none placeholder-gray-400 dark:placeholder-gray-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3.5 transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>
 
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
 
        {/* Filter + Count Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Products</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{products.length} items found</p>
          </div>
 
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-sm border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm cursor-pointer"
          >
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="home">Home & Kitchen</option>
            <option value="sports">Sports</option>
          </select>
        </div>
 
        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">No products found</h3>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Try a different search term or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
 
export default Home