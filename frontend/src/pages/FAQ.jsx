import { useState } from 'react'
import { Link } from 'react-router-dom'

const faqs = [
  {
    category: 'Orders & Payments',
    items: [
      {
        q: 'How do I place an order on Shopyra?',
        a: 'Simply browse our products, click "Add to Cart" on any item you like, then head to your cart and click "Proceed to Checkout". Follow the steps to enter your delivery address and confirm your order.',
      },
      {
        q: 'What payment methods are accepted?',
        a: 'We accept all major credit/debit cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm), Net Banking, and Cash on Delivery for eligible pin codes.',
      },
      {
        q: 'Can I modify or cancel my order after placing it?',
        a: 'Orders can be cancelled or modified within 1 hour of placement. After that, the order enters processing and cannot be changed. Please contact our support team immediately if you need assistance.',
      },
      {
        q: 'Will I receive an order confirmation?',
        a: 'Yes! An order confirmation with your Order ID is shown immediately on screen, and a confirmation email is sent to your registered email address within a few minutes.',
      },
    ],
  },
  {
    category: 'Shipping & Delivery',
    items: [
      {
        q: 'How long does delivery take?',
        a: 'Standard delivery takes 3–7 business days depending on your location. Metro cities typically receive orders within 2–3 days, while remote areas may take up to 7 days.',
      },
      {
        q: 'Is there a delivery charge?',
        a: 'Delivery is completely free on all orders, no minimum order value required. We believe great shopping should come with no hidden costs.',
      },
      {
        q: 'Can I track my order?',
        a: 'Yes, once your order is shipped you will receive a tracking link via email and SMS. You can use this link to monitor your delivery in real time.',
      },
    ],
  },
  {
    category: 'Returns & Refunds',
    items: [
      {
        q: 'What is the return window?',
        a: 'We offer a hassle-free 7-day return window from the date of delivery. Items must be unused, in original packaging, and accompanied by the original receipt or order ID.',
      },
      {
        q: 'How long does a refund take?',
        a: 'Once we receive and inspect the returned item, refunds are processed within 3–5 business days. The amount will be credited back to your original payment method.',
      },
      {
        q: 'Are there any items that cannot be returned?',
        a: 'Certain categories like perishables, intimate wear, and customised items are non-returnable for hygiene and quality reasons. These are clearly marked on the product page.',
      },
    ],
  },
  {
    category: 'Account & Security',
    items: [
      {
        q: 'How do I reset my password?',
        a: `On the Login page, click "Forgot Password" and enter your registered email. You will receive a reset link within a few minutes. Check your spam folder if it doesn't arrive.`,
      },
      {
        q: 'Is my personal data safe with Shopyra?',
        a: 'Absolutely. We use industry-standard SSL encryption for all transactions and never sell your personal data to third parties. Please read our Privacy Policy for full details.',
      },
    ],
  },
]

const AccordionItem = ({ q, a }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100 dark:border-gray-700 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-4 text-left gap-4 group"
      >
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {q}
        </span>
        <span className={`shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${open ? 'rotate-180 bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400' : ''}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-48 pb-4' : 'max-h-0'}`}>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

const FAQ = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">

      {/* Hero */}
      <div className="bg-linear-to-br from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 py-16 px-6 text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">Help Center</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Frequently Asked Questions</h1>
        <p className="text-blue-100 text-sm max-w-xl mx-auto">
          Everything you need to know about shopping with Shopyra. Can't find your answer?{' '}
          <Link to="/contact" className="underline font-semibold text-white hover:text-blue-200">Contact us</Link>.
        </p>
      </div>

      {/* FAQ Content */}
      <div className="max-w-3xl mx-auto px-6 py-14 space-y-8">
        {faqs.map((section) => (
          <div key={section.category} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
            {/* Section Header */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
              <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wide">{section.category}</h2>
            </div>
            {/* Items */}
            <div className="px-6">
              {section.items.map((item) => (
                <AccordionItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}

        {/* Still need help? */}
        <div className="bg-blue-600 dark:bg-blue-700 rounded-2xl p-8 text-center text-white">
          <h3 className="text-lg font-bold mb-2">Still have questions?</h3>
          <p className="text-blue-100 text-sm mb-5">Our support team is available Monday–Saturday, 9 AM to 6 PM IST.</p>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-600 font-bold text-sm px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            Contact Support →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default FAQ