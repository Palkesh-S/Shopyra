// import React, { useState } from 'react'
// import api from '../api/axios'
// import { useNavigate, Link } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' })
//   const [msg, setMsg] = useState('')
//   const [error, setError] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const navigate = useNavigate()
//   const { login } = useAuth()

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     if (!form.email || !form.password) {
//       setMsg('All fields are required'); setError(true); return
//     }
//     try {
//       setLoading(true); setMsg(''); setError(false)
//       const res = await api.post('/auth/login', form)
//       login(res.data.user, res.data.token)
//       setMsg('Login successful ✅')
//       setTimeout(() => navigate('/'), 800)
//     } catch (err) {
//       setError(true)
//       setMsg(err.response?.data?.message || 'Login failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 flex items-center justify-center px-6 py-12">
//       <div className="w-full max-w-sm">

//         {/* Logo */}
//         <div className="text-center mb-8">
//           <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
//             SHOPYRA
//           </Link>
//           <h2 className="text-xl font-bold text-gray-900 mt-4">Welcome back</h2>
//           <p className="text-sm text-gray-500 mt-1">Sign in to your account</p>
//         </div>

//         {/* Card */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-md shadow-gray-100 p-8">

//           {/* Status Message */}
//           {msg && (
//             <div className={`mb-5 flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-xl ${
//               error
//                 ? 'bg-red-50 text-red-600 border border-red-100'
//                 : 'bg-green-50 text-green-700 border border-green-100'
//             }`}>
//               <span>{error ? '⚠️' : '✅'}</span>
//               {msg}
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-5">
//             {/* Email */}
//             <div>
//               <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="you@example.com"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Enter your password"
//                 value={form.password}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               />
//             </div>

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 flex items-center justify-center gap-2 mt-1"
//             >
//               {loading ? (
//                 <>
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   Signing in...
//                 </>
//               ) : 'Sign In'}
//             </button>
//           </form>
//         </div>

//         {/* Footer */}
//         <p className="text-center text-sm text-gray-500 mt-6">
//           Don't have an account?{' '}
//           <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
//             Create one
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Login

import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [msg, setMsg] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setMsg('All fields are required'); setError(true); return
    }
    try {
      setLoading(true); setMsg(''); setError(false)
      const res = await api.post('/auth/login', form)
      login(res.data.user, res.data.token)
      setMsg('Login successful ✅')
      setTimeout(() => navigate('/'), 800)
    } catch (err) {
      setError(true)
      setMsg(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-6 py-12 transition-colors duration-200">
      <div className="w-full max-w-sm">

        {/* Logo + Heading */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
            SHOPYRA
          </Link>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-4">
            Welcome back
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Sign in to your account
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-md shadow-gray-100 dark:shadow-none p-8">

          {/* Status Message */}
          {msg && (
            <div className={`mb-5 flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-xl ${
              error
                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-800/40'
                : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-800/40'
            }`}>
              <span>{error ? '⚠️' : '✅'}</span>
              {msg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1.5">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 dark:shadow-none flex items-center justify-center gap-2 mt-1"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login