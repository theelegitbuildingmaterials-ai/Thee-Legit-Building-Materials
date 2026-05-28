import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import {
  Home, ShoppingBag, Phone, ShoppingCart, Menu, X, User, LogOut,
  ChevronRight, HardHat, MapPin
} from 'lucide-react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const { user, logout } = useAuth()
  const { cartCount, setIsCartOpen } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/shop', label: 'Shop', icon: ShoppingBag },
    { to: '/contact', label: 'Contact', icon: Phone },
  ]

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/auth')
  }

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-dark-100/50 shadow-sm">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 gradient-orange rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/30 transition-shadow">
                <HardHat className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-display font-bold text-lg lg:text-xl text-dark-900 leading-tight">
                  Thee Legit
                </h1>
                <p className="text-[10px] lg:text-xs text-brand-600 font-semibold tracking-wider uppercase">
                  Building Materials
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive(link.to)
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-dark-600 hover:bg-dark-50 hover:text-dark-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl hover:bg-dark-50 transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-dark-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-2 rounded-xl hover:bg-dark-50 transition-colors"
                >
                  <div className="w-8 h-8 gradient-orange rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-dark-700 hidden lg:block">
                    {user?.fullNames?.split(' ')[0] || 'User'}
                  </span>
                </button>

                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-dark-100/50 z-50 overflow-hidden animate-scale-in">
                      <div className="p-4 border-b border-dark-100/50">
                        <p className="font-semibold text-dark-900">{user?.fullNames}</p>
                        <p className="text-sm text-dark-500">{user?.phoneNumber}</p>
                        <div className="flex items-center gap-1.5 mt-2 text-xs text-dark-400">
                          <MapPin className="w-3 h-3" />
                          {user?.address}
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2.5 rounded-xl hover:bg-dark-50 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 text-dark-700" />
                ) : (
                  <Menu className="w-5 h-5 text-dark-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div className="absolute inset-0 bg-dark-950/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
          <div className="absolute top-16 left-0 right-0 bg-white border-b border-dark-100 shadow-xl animate-slide-down">
            <div className="p-4 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.to)
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-dark-600 hover:bg-dark-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {link.label}
                    <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                  </Link>
                )
              })}
              <div className="pt-2 border-t border-dark-100/50 mt-2">
                <button
                  onClick={() => {
                    setIsMenuOpen(false)
                    handleLogout()
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
