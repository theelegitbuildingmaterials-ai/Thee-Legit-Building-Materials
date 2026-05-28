import React from 'react'
import { Link } from 'react-router-dom'
import { HardHat, Phone, Mail, MapPin, Facebook, Instagram, Twitter, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-950 text-white">
      {/* CTA Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto section-padding py-12 lg:py-16">
          <div className="bg-gradient-to-r from-brand-600 to-brand-500 rounded-3xl p-8 lg:p-12 text-center lg:text-left relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl lg:text-3xl font-bold mb-2">
                  Ready to Build Something Great?
                </h3>
                <p className="text-brand-100 text-lg">
                  Get premium materials delivered to your site today.
                </p>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-colors shadow-lg whitespace-nowrap"
              >
                Start Shopping
                <ArrowUp className="w-5 h-5 rotate-45" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto section-padding py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 gradient-orange rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                <HardHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl">Thee Legit</h3>
                <p className="text-xs text-brand-400 font-semibold tracking-wider uppercase">Building Materials</p>
              </div>
            </div>
            <p className="text-dark-300 text-sm leading-relaxed mb-6">
              Your trusted partner for premium building materials. We deliver quality, 
              reliability, and excellence to every construction project across Kenya.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop', to: '/shop' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'About Us', to: '/' },
                { label: 'Delivery Info', to: '/shop' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-dark-300 hover:text-brand-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5">Our Products</h4>
            <ul className="space-y-3">
              {['Building Stones', 'Sand & Ballast', 'Cement', 'Iron Sheets', 'Metals & Steel'].map((item) => (
                <li key={item}>
                  <Link
                    to="/shop"
                    className="text-dark-300 hover:text-brand-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <a href="tel:0721490724" className="text-dark-300 text-sm hover:text-brand-400 transition-colors">
                    0721 490 724
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a href="mailto:miltonkoch@gmail.com" className="text-dark-300 text-sm hover:text-brand-400 transition-colors">
                    miltonkoch@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">Location</p>
                  <p className="text-dark-300 text-sm">Nairobi, Kenya</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto section-padding py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-400 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Thee Legit Building Materials. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-dark-400 hover:text-brand-400 transition-colors text-sm"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
