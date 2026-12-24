import React from 'react'
import { Link } from 'react-router-dom'

const columns = [
  [
    {
      title: 'General Information',
      links: [
        'About Us',
        'Frequently Asked Questions',
        'Posting Rules',
        'Terms of Service',
        'Privacy Policy',
      ],
    },
    {
      title: 'Working with Ads',
      links: [
        'How to reply to an Ad',
        'Favorites',
        'How to post an Ad',
        'Ad Limits',
        'Managing your Ads',
        'Deactivating Ads',
        'Moderation of Ads',
        'Why do Ads get blocked and/or removed?',
        'How to report violations?',
      ],
    },
  ],
  [
    {
      title: 'Online booking',
      links: [
        'What is an online booking?',
        'For Guests',
        'For Hosts',
        'Troubleshooting',
      ],
    },
    {
      title: 'Buy with Delivery',
      links: [
        'Frequently Asked Questions',
        'FAQ for Online Sellers',
        'Return and Refund Policy',
        'Public Offer Agreement',
      ],
    },
    {
      title: 'Additional Services',
      links: [
        'Top Ads',
        'Homepage Ads',
        'Ad Labels',
        'Account Types',
        'Bundles',
      ],
    },
    {
      title: 'Selling Tips',
      links: [
        'How to Sell Effectively on List',
        'How do buyers and sellers connect?',
        'What if my product does not sell for a long time?',
      ],
    },
    {
      title: 'Payments',
      links: [
        'Using self service terminals',
        'Credit card payments',
        'Other payment methods',
        'Refunds',
      ],
    },
  ],
  [
    {
      title: 'Ad Campaigns',
      links: [
        'List Ads Rules',
        'About List Ads',
      ],
    },
    {
      title: 'My Account',
      links: [
        'Registration',
        'My Ads',
        'Messages',
        'List.am wallet',
        'Settings',
        'Managing your account',
      ],
    },
    {
      title: 'Safety',
      links: [
        'How to sell safely',
        'How to buy safely',
        'How to safely look for a job',
        'How to safely search for real estate',
        'SMS and phone fraud',
        'Foreign scammers',
        'How does List.am protect its users?',
        { label: 'Identity Verification', to: '/verification' },
      ],
    },
    {
      title: 'Contact Us',
      links: [],
    },
  ],
]

export default function Text() {
  return (
    <main className="w-full flex-1 bg-white">
      <div className="mx-auto max-w-5xl px-4 pt-3 pb-16">
        <div className="mb-6 flex items-center gap-1.5 text-xs text-gray-500">
          <Link to="/" className="hover:text-blue-600 hover:underline">
            Home
          </Link>
          <span>›</span>
          <span className="text-gray-700">Help</span>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
          {columns.map((column, colIdx) => (
            <div key={colIdx} className="space-y-6">
              {column.map((section) => (
                <section key={section.title}>
                  <h2 className="mb-2.5 text-[15px] font-bold text-gray-900">
                    {section.title}
                  </h2>
                  {section.links.length > 0 && (
                    <ul className="space-y-2">
                      {section.links.map((item) => {
                        const label = typeof item === 'string' ? item : item.label
                        const to = typeof item === 'string' ? '#' : item.to
                        return (
                          <li key={label}>
                            <Link
                              to={to}
                              className="block text-[13px] leading-snug text-gray-700 hover:text-blue-600 hover:underline"
                            >
                              {label}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}