

// import { useState } from 'react'
// import api from '../api/axios'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// const fieldConfig = {
//   fullName:     { label: 'Full Name',     type: 'text',   placeholder: 'John Doe' },
//   phoneNumber:  { label: 'Phone Number',  type: 'tel',    placeholder: '+91 98765 43210' },
//   addressLine:  { label: 'Address Line',  type: 'text',   placeholder: 'House No., Street, Area' },
//   city:         { label: 'City',          type: 'text',   placeholder: 'Mumbai' },
//   state:        { label: 'State',         type: 'text',   placeholder: 'Maharashtra' },
//   pincode:      { label: 'Pincode',       type: 'text',   placeholder: '400001' },
// }

// const CheckoutAddress = () => {
//   const { user } = useAuth()
//   const navigate = useNavigate()
//   const [form, setForm] = useState({
//     fullName: '', phoneNumber: '', addressLine: '', city: '', state: '', pincode: '',
//   })

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const saveAddress = async (e) => {
//     e.preventDefault()
//     if (!user) { navigate('/login'); return }
//     try {
//       await api.post('/address/add', form)
//       navigate('/checkout')
//     } catch (err) {
//       console.error(err)
//       alert('Failed to save address')
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-start justify-center py-12 px-6">
//       <div className="w-full max-w-lg">

//         {/* Header */}
//         <div className="mb-8">
//           <button
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors mb-5"
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//             </svg>
//             Back
//           </button>
//           <h1 className="text-2xl font-extrabold text-gray-900">Delivery Address</h1>
//           <p className="text-sm text-gray-500 mt-1">Add a new shipping address</p>
//         </div>

//         {/* Form Card */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
//           <form onSubmit={saveAddress} className="space-y-5">

//             {/* Grid: Name + Phone */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               {['fullName', 'phoneNumber'].map((key) => (
//                 <div key={key}>
//                   <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
//                     {fieldConfig[key].label}
//                   </label>
//                   <input
//                     type={fieldConfig[key].type}
//                     name={key}
//                     value={form[key]}
//                     placeholder={fieldConfig[key].placeholder}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 placeholder-gray-400 text-gray-800 transition"
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* Address Line */}
//             <div>
//               <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
//                 {fieldConfig.addressLine.label}
//               </label>
//               <input
//                 type="text"
//                 name="addressLine"
//                 value={form.addressLine}
//                 placeholder={fieldConfig.addressLine.placeholder}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 placeholder-gray-400 text-gray-800 transition"
//               />
//             </div>

//             {/* City + State + Pincode */}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//               {['city', 'state', 'pincode'].map((key) => (
//                 <div key={key}>
//                   <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
//                     {fieldConfig[key].label}
//                   </label>
//                   <input
//                     type={fieldConfig[key].type}
//                     name={key}
//                     value={form[key]}
//                     placeholder={fieldConfig[key].placeholder}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 placeholder-gray-400 text-gray-800 transition"
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* Submit */}
//             <button
//               type="submit"
//               className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-sm shadow-blue-100 mt-2"
//             >
//               Save & Continue →
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CheckoutAddress

import { useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const fieldConfig = {
  fullName:    { label: 'Full Name',     type: 'text',  placeholder: 'John Doe' },
  phoneNumber: { label: 'Phone Number',  type: 'tel',   placeholder: '+91 98765 43210' },
  addressLine: { label: 'Address Line',  type: 'text',  placeholder: 'House No., Street, Area' },
  city:        { label: 'City',          type: 'text',  placeholder: 'Mumbai' },
  state:       { label: 'State',         type: 'text',  placeholder: 'Maharashtra' },
  pincode:     { label: 'Pincode',       type: 'text',  placeholder: '400001' },
}

const inputClass =
  'w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition'

const CheckoutAddress = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '', phoneNumber: '', addressLine: '', city: '', state: '', pincode: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const saveAddress = async (e) => {
    e.preventDefault()
    if (!user) { navigate('/login'); return }
    try {
      await api.post('/address/add', form)
      navigate('/checkout')
    } catch (err) {
      console.error(err)
      alert('Failed to save address')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-start justify-center py-12 px-6 transition-colors duration-200">
      <div className="w-full max-w-lg">

        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-5"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Delivery Address</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Add a new shipping address</p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-7">
          <form onSubmit={saveAddress} className="space-y-5">

            {/* Name + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {['fullName', 'phoneNumber'].map((key) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                    {fieldConfig[key].label}
                  </label>
                  <input
                    type={fieldConfig[key].type}
                    name={key}
                    value={form[key]}
                    placeholder={fieldConfig[key].placeholder}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            {/* Address Line */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                {fieldConfig.addressLine.label}
              </label>
              <input
                type="text"
                name="addressLine"
                value={form.addressLine}
                placeholder={fieldConfig.addressLine.placeholder}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            {/* City + State + Pincode */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {['city', 'state', 'pincode'].map((key) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                    {fieldConfig[key].label}
                  </label>
                  <input
                    type={fieldConfig[key].type}
                    name={key}
                    value={form[key]}
                    placeholder={fieldConfig[key].placeholder}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 mt-2"
            >
              Save & Continue →
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CheckoutAddress