// import { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import api from '../api/axios'

// const Signup = () => {
//   const navigate = useNavigate()
//   const [form, setForm] = useState({ name: '', email: '', password: '' })
//   const [loading, setLoading] = useState(false)

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const handleSignup = async (e) => {
//     e.preventDefault()
//     try {
//       setLoading(true)
//       await api.post('/auth/signup', form)
//       navigate('/login')
//     } catch (error) {
//       console.error(error)
//       alert('Signup failed. Please try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fields = [
//     { name: 'name',     label: 'Full Name',      type: 'text',     placeholder: 'John Doe' },
//     { name: 'email',    label: 'Email Address',  type: 'email',    placeholder: 'you@example.com' },
//     { name: 'password', label: 'Password',       type: 'password', placeholder: 'Create a strong password' },
//   ]

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 flex items-center justify-center px-6 py-12">
//       <div className="w-full max-w-sm">

//         {/* Logo + Heading */}
//         <div className="text-center mb-8">
//           <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
//             SHOPYRA
//           </Link>
//           <h2 className="text-xl font-bold text-gray-900 mt-4">Create your account</h2>
//           <p className="text-sm text-gray-500 mt-1">Join thousands of happy shoppers</p>
//         </div>

//         {/* Card */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-md shadow-gray-100 p-8">
//           <form onSubmit={handleSignup} className="space-y-5">

//             {fields.map(({ name, label, type, placeholder }) => (
//               <div key={name}>
//                 <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
//                   {label}
//                 </label>
//                 <input
//                   type={type}
//                   name={name}
//                   value={form[name]}
//                   placeholder={placeholder}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                 />
//               </div>
//             ))}

//             {/* Terms */}
//             <p className="text-xs text-gray-400 leading-relaxed">
//               By creating an account, you agree to our{' '}
//               <a href="#" className="text-blue-500 hover:underline">Terms of Service</a>{' '}
//               and{' '}
//               <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>.
//             </p>

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 flex items-center justify-center gap-2"
//             >
//               {loading ? (
//                 <>
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   Creating account...
//                 </>
//               ) : 'Create Account →'}
//             </button>
//           </form>
//         </div>

//         {/* Footer */}
//         <p className="text-center text-sm text-gray-500 mt-6">
//           Already have an account?{' '}
//           <Link to="/login" className="text-blue-600 font-semibold hover:underline">
//             Sign in
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Signup

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

const Signup = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSignup = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await api.post('/auth/signup', form)
      navigate('/login')
    } catch (error) {
      console.error(error)
      alert('Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { name: 'name',     label: 'Full Name',     type: 'text',     placeholder: 'John Doe' },
    { name: 'email',    label: 'Email Address', type: 'email',    placeholder: 'you@example.com' },
    { name: 'password', label: 'Password',      type: 'password', placeholder: 'Create a strong password' },
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-6 py-12 transition-colors duration-200">
      <div className="w-full max-w-sm">

        {/* Logo + Heading */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
            SHOPYRA
          </Link>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-4">
            Create your account
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Join thousands of happy shoppers
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-md shadow-gray-100 dark:shadow-none p-8">
          <form onSubmit={handleSignup} className="space-y-5">

            {fields.map(({ name, label, type, placeholder }) => (
              <div key={name}>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1.5">
                  {label}
                </label>
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  placeholder={placeholder}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            ))}

            {/* Terms */}
            <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
              By creating an account, you agree to our{' '}
              <a href="#" className="text-blue-500 dark:text-blue-400 hover:underline">Terms of Service</a>{' '}
              and{' '}
              <a href="#" className="text-blue-500 dark:text-blue-400 hover:underline">Privacy Policy</a>.
            </p>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 dark:shadow-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating account...
                </>
              ) : 'Create Account →'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup