// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useCart } from '../context/CartContext'
 
// const Navbar = () => {
//   const navigate = useNavigate()
//   const { user, logout } = useAuth()
//   const { cart } = useCart()
//   const cartCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0
 
//   return (
//     <nav className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
 
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-2">
//           <span className="text-2xl font-extrabold tracking-tight text-blue-600">
//             SHOPYRA
//           </span>
//           <span className="hidden sm:inline-block text-xs font-medium bg-blue-50 text-blue-500 px-2 py-0.5 rounded-full border border-blue-100">
//             Store
//           </span>
//         </Link>
 
//         {/* Right Section */}
//         <div className="flex items-center gap-5">
 
//           {/* Cart Icon */}
//           <Link
//             to="/cart"
//             className="relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 text-gray-600 group-hover:text-blue-600 transition-colors"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z"
//               />
//             </svg>
//             {cartCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-md">
//                 {cartCount}
//               </span>
//             )}
//           </Link>
 
//           {/* Auth Buttons */}
//           {!user ? (
//             <div className="flex items-center gap-2">
//               <Link
//                 to="/login"
//                 className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-100"
//               >
//                 Sign Up
//               </Link>
//             </div>
//           ) : (
//             <div className="flex items-center gap-3">
//               <span className="hidden sm:block text-sm text-gray-500 font-medium">
//                 Hi, {user.name?.split(' ')[0] || 'User'} 👋
//               </span>
//               <button
//                 onClick={() => { logout(); navigate('/login') }}
//                 className="text-sm font-semibold text-red-500 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   )
// }
 
// export default Navbar


import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
 
const Navbar = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const { isDark, toggle } = useTheme()
 
  const cartCount =
    cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0
 
  return (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
 
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-blue-600">
            SHOPYRA
          </span>
          <span className="hidden sm:inline-block text-xs font-medium bg-blue-50 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400 px-2 py-0.5 rounded-full border border-blue-100 dark:border-blue-800">
            Store
          </span>
        </Link>
 
        {/* Right Section */}
        <div className="flex items-center gap-3">
 
          {/* 🌙 Dark Mode Toggle */}
          <button
            onClick={toggle}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>
 
          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 19a1 1 0 100 2 1 1 0 000-2zm7 0a1 1 0 100 2 1 1 0 000-2z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-md">
                {cartCount}
              </span>
            )}
          </Link>
 
          {/* Auth */}
          {!user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-sm text-gray-500 dark:text-gray-400 font-medium">
                Hi, {user.name?.split(' ')[0] || 'User'} 👋
              </span>
              <button
                onClick={() => { logout(); navigate('/login') }}
                className="text-sm font-semibold text-red-500 border border-red-200 dark:border-red-800/60 px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
 
export default Navbar