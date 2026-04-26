// import { Link } from 'react-router-dom'

// const Footer = () => {
//   return (
//     <footer className="bg-gray-950 text-gray-400 mt-20">
//       <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

//         {/* Brand */}
//         <div className="col-span-1 sm:col-span-2 md:col-span-1">
//           <Link to="/" className="text-2xl font-extrabold text-white tracking-tight">
//             SHOPYRA
//           </Link>
//           <p className="mt-3 text-sm leading-relaxed text-gray-500">
//             Your modern shopping destination. Quality products, seamless experience.
//           </p>
//           <div className="flex gap-3 mt-5">
//             {[
//               { label: 'Twitter',   path: 'M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016.5 3a4.5 4.5 0 00-4.5 4.5v1A10.5 10.5 0 013 5s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
//               { label: 'Instagram', path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 20.5h11a2 2 0 002-2v-11a2 2 0 00-2-2h-11a2 2 0 00-2 2v11a2 2 0 002 2z' },
//               { label: 'Facebook',  path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
//             ].map(({ label, path }) => (
//               <a key={label} href="#" aria-label={label}
//                 className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-blue-600 transition-colors duration-200">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
//                   <path strokeLinecap="round" strokeLinejoin="round" d={path} />
//                 </svg>
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Quick Links</h4>
//           <ul className="space-y-2.5 text-sm">
//             {[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Login', to: '/login' }, { label: 'Sign Up', to: '/signup' }].map(({ label, to }) => (
//               <li key={label}>
//                 <Link to={to} className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">{label}</Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Support */}
//         <div>
//           <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Support</h4>
//           <ul className="space-y-2.5 text-sm">
//             {['FAQ', 'Shipping Policy', 'Return Policy', 'Contact Us'].map((item) => (
//               <li key={item}>
//                 <a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">{item}</a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact */}
//         <div>
//           <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Contact</h4>
//           <ul className="space-y-3 text-sm">
//             {[
//               { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', text: 'support@shopyra.com' },
//               { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21L8.5 10.5a11.042 11.042 0 005 5l1.113-1.724a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', text: '+91 98765 43210' },
//               { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z', text: 'Mumbai, India' },
//             ].map(({ icon, text }) => (
//               <li key={text} className="flex items-start gap-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-0.5 shrink-0 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                   <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
//                 </svg>
//                 {text}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="border-t border-gray-800">
//         <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
//           <p>© {new Date().getFullYear()} Shopyra. All rights reserved.</p>
//           <div className="flex gap-5">
//             <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }

// export default Footer

import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="col-span-1 sm:col-span-2 md:col-span-1">
          <Link to="/" className="text-2xl font-extrabold text-white tracking-tight">
            SHOPYRA
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-gray-500">
            Your modern shopping destination. Quality products, seamless experience, zero hassle.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 mt-5">
            {[
              { label: 'Twitter',   path: 'M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016.5 3a4.5 4.5 0 00-4.5 4.5v1A10.5 10.5 0 013 5s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
              { label: 'Instagram', path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 20.5h11a2 2 0 002-2v-11a2 2 0 00-2-2h-11a2 2 0 00-2 2v11a2 2 0 002 2z' },
              { label: 'Facebook',  path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
            ].map(({ label, path }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-blue-600 transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'Home',    to: '/'       },
              { label: 'Cart',    to: '/cart'   },
              { label: 'Login',   to: '/login'  },
              { label: 'Sign Up', to: '/signup' },
            ].map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support — links to the 4 new pages */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
            Support
          </h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'FAQ',             to: '/faq'             },
              { label: 'Shipping Policy', to: '/shipping-policy' },
              { label: 'Return Policy',   to: '/return-policy'   },
              { label: 'Contact Us',      to: '/contact'         },
            ].map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              {
                icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                text: 'support@shopyra.com',
                href: 'mailto:support@shopyra.com',
              },
              {
                icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21L8.5 10.5a11.042 11.042 0 005 5l1.113-1.724a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
                text: '+91 98765 43210',
                href: 'tel:+919876543210',
              },
              {
                icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
                text: 'Mumbai, India — 400001',
                href: null,
              },
            ].map(({ icon, text, href }) => (
              <li key={text} className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-0.5 shrink-0 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
                {href ? (
                  <a href={href} className="hover:text-white transition-colors">{text}</a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Policy Links Bar */}
      <div className="border-t border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            { label: 'FAQ',             to: '/faq'             },
            { label: 'Shipping Policy', to: '/shipping-policy' },
            { label: 'Return Policy',   to: '/return-policy'   },
            { label: 'Contact Us',      to: '/contact'         },
          ].map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-xs text-gray-600 hover:text-gray-300 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Shopyra. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer