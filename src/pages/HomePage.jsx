import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import {
  Truck, Clock, Shield, Award, ArrowRight, ChevronLeft, ChevronRight,
  HardHat, MapPin, Phone, TrendingUp, Users, Package, CheckCircle2
} from 'lucide-react'

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80',
    title: 'Premium Building Materials',
    subtitle: 'Delivered to Your Site',
    description: 'From foundation to finish, we supply the highest quality stones, sand, cement, and metals for your construction projects.',
  },
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80',
    title: 'Reliable Delivery Fleet',
    subtitle: 'On-Time, Every Time',
    description: 'Our modern tipper trucks and logistics network ensure your materials arrive exactly when and where you need them.',
  },
  {
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600&q=80',
    title: 'Quality You Can Trust',
    subtitle: 'Certified & Tested',
    description: 'Every batch of materials undergoes rigorous quality testing to meet and exceed industry standards.',
  },
]

const features = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day or next-day delivery to your construction site across Kenya. Real-time tracking included.',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'All materials tested and certified. We stand behind every product we sell with our quality promise.',
  },
  {
    icon: Award,
    title: 'Best Prices',
    description: 'Competitive wholesale pricing with volume discounts. Get more value for your construction budget.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer service and order processing. We are here when you need us.',
  },
]

const stats = [
  { value: '10K+', label: 'Deliveries Made', icon: Package },
  { value: '500+', label: 'Happy Clients', icon: Users },
  { value: '15+', label: 'Counties Covered', icon: MapPin },
  { value: '99%', label: 'Satisfaction Rate', icon: TrendingUp },
]

const services = [
  {
    title: 'Building Stones',
    description: 'Machine-cut, foundation, and bush stones in various sizes and qualities.',
    image: 'https://images.unsplash.com/photo-1518005068251-37900150dfca?w=600&q=80',
    link: '/shop',
  },
  {
    title: 'Sand & Ballast',
    description: 'Fine river sand, pit sand, and hardcore ballast for concrete and foundations.',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80',
    link: '/shop',
  },
  {
    title: 'Cement',
    description: 'High-strength cement from top brands: Bamburi, Savannah, and Portland.',
    image: 'https://images.unsplash.com/photo-1565514020176-db9e6772fa1c?w=600&q=80',
    link: '/shop',
  },
  {
    title: 'Iron Sheets & Metals',
    description: 'Corrugated sheets, steel bars, rods, and all metal fabrication materials.',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80',
    link: '/shop',
  },
]

const testimonials = [
  {
    name: 'James Mwangi',
    role: 'Contractor, Nairobi',
    content: 'Thee Legit has been our go-to supplier for over 2 years. Their stones are consistently high quality and delivery is always on time.',
    rating: 5,
  },
  {
    name: 'Grace Wanjiku',
    role: 'Home Owner, Kiambu',
    content: 'I built my family home using materials from Thee Legit. The prices were fair and the sand quality was excellent. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Peter Ochieng',
    role: 'Developer, Kisumu',
    content: 'Their logistics team is exceptional. We ordered ballast and cement for a 50-unit project and everything arrived perfectly.',
    rating: 5,
  },
]

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  useScrollAnimation()

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  return (
    <div className="overflow-hidden">
      {/* Hero Slider */}
      <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/60 to-transparent" />
            </div>
            <div className="relative h-full max-w-7xl mx-auto section-padding flex items-center">
              <div className="max-w-2xl">
                <div className={`transition-all duration-700 delay-200 ${
                  index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  <span className="inline-block px-4 py-1.5 bg-brand-500/20 text-brand-400 text-sm font-semibold rounded-full mb-4 border border-brand-500/30">
                    {slide.subtitle}
                  </span>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-dark-200 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link to="/shop" className="btn-primary text-base px-8 py-4">
                      Browse Materials
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                    <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all">
                      <Phone className="w-5 h-5" />
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
          <button
            onClick={() => { prevSlide(); setIsAutoPlaying(false) }}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => { setCurrentSlide(index); setIsAutoPlaying(false) }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'w-8 bg-brand-500' : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => { nextSlide(); setIsAutoPlaying(false) }}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-brand-600 py-8 -mt-1 relative z-10">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-display text-2xl lg:text-3xl font-bold">{stat.value}</p>
                    <p className="text-brand-100 text-sm">{stat.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-600 text-sm font-semibold rounded-full mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-dark-900 mb-4">
              Building Trust, <span className="text-gradient">Delivering Quality</span>
            </h2>
            <p className="text-dark-500 text-lg max-w-2xl mx-auto">
              We combine industry expertise with modern logistics to provide an unmatched building materials supply experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="card-premium p-8 text-center group animate-on-scroll"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mx-auto mb-6 gradient-orange rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-dark-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-dark-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services / Products Preview */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-1.5 bg-brand-100 text-brand-700 text-sm font-semibold rounded-full mb-4">
              Our Products
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-dark-900 mb-4">
              Everything You Need to <span className="text-gradient">Build</span>
            </h2>
            <p className="text-dark-500 text-lg max-w-2xl mx-auto">
              From raw materials to finished supplies, we stock a comprehensive range of construction essentials.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] animate-on-scroll"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-dark-200 text-sm mb-4 line-clamp-2">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-brand-400 text-sm font-semibold group-hover:text-brand-300 transition-colors">
                    Shop Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About / Content Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="animate-on-scroll">
              <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-600 text-sm font-semibold rounded-full mb-4">
                About Us
              </span>
              <h2 className="font-display text-3xl lg:text-5xl font-bold text-dark-900 mb-6">
                Kenya's Most Trusted <span className="text-gradient">Building Materials</span> Supplier
              </h2>
              <div className="space-y-4 text-dark-600 leading-relaxed">
                <p>
                  At Thee Legit Building Materials, we understand that the foundation of every great structure begins with quality materials. 
                  Since our establishment, we have been committed to supplying construction professionals and homeowners with the finest 
                  building materials available in Kenya.
                </p>
                <p>
                  Our extensive inventory includes machine-cut stones, river sand, hardcore ballast, premium cement, corrugated iron sheets, 
                  and structural metals. Every product in our catalog undergoes rigorous quality testing to ensure it meets industry standards.
                </p>
                <p>
                  What sets us apart is our integrated logistics network. With our fleet of modern tipper trucks and GPS-tracked deliveries, 
                  we bring the materials yard directly to your construction site. Real-time order tracking, live location sharing, and 
                  professional handling ensure your project stays on schedule.
                </p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'ISO-certified quality standards',
                  'Nationwide delivery coverage',
                  'Competitive wholesale pricing',
                  'Dedicated customer support team',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0" />
                    <span className="text-dark-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/shop" className="btn-primary mt-8 inline-flex">
                Explore Our Shop
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
            <div className="relative animate-on-scroll">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-500/10">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                  alt="Construction site"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/30 to-transparent" />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 lg:-left-10 bg-white rounded-2xl shadow-xl p-6 border border-dark-100/50 max-w-[200px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="font-bold text-2xl text-dark-900">99%</span>
                </div>
                <p className="text-sm text-dark-500">On-time delivery rate across all orders</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-dark-950">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="inline-block px-4 py-1.5 bg-brand-500/20 text-brand-400 text-sm font-semibold rounded-full mb-4 border border-brand-500/30">
              Testimonials
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4">
              What Our <span className="text-brand-400">Clients Say</span>
            </h2>
            <p className="text-dark-400 text-lg max-w-2xl mx-auto">
              Don't just take our word for it. Here's what builders and developers across Kenya have to say.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-dark-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-on-scroll"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-brand-500 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-dark-200 leading-relaxed mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 gradient-orange rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-dark-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
          <HardHat className="w-16 h-16 text-white/20 mx-auto mb-6" />
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-6">
            Start Your Project Today
          </h2>
          <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
            Browse our complete catalog of building materials, get instant quotes, and schedule delivery to your site in minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-colors shadow-lg">
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-700 text-white font-bold rounded-xl hover:bg-brand-800 transition-colors border border-brand-400/30">
              <Phone className="w-5 h-5" />
              Call Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
