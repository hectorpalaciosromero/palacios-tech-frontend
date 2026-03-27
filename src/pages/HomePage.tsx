import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, Headphones, Zap, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { SectionHeader, ProductGrid, CategoryCard, TestimonialCard } from '@/components/common';
import { getFeaturedProducts, categories, testimonials } from '@/data';

const benefits = [
  { icon: Truck, title: 'Envío gratis', description: 'En compras mayores a S/ 299' },
  { icon: Shield, title: 'Garantía extendida', description: 'Hasta 2 años en todos los productos' },
  { icon: Headphones, title: 'Soporte 24/7', description: 'Atención dedicada por expertos' },
  { icon: Zap, title: 'Entrega rápida', description: 'Recibe en 24-48 horas en Lima' },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 8);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500 rounded-full blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-medium mb-6">
                <Zap size={14} className="text-indigo-400" />
                Tecnología premium para tu día a día
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-6"
            >
              Smart Tech,
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Better Living
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed"
            >
              Descubre la mejor selección de tecnología. Laptops, smartphones, audio y accesorios con envío rápido y garantía extendida.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/shop">
                <Button size="lg" className="text-base">
                  Explorar tienda
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/shop?sort=popular">
                <Button variant="outline" size="lg" className="text-base !border-slate-500 !text-slate-300 hover:!border-white hover:!text-white">
                  Más vendidos
                  <ChevronRight size={18} />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              { value: '2,500+', label: 'Productos' },
              { value: '15K+', label: 'Clientes felices' },
              { value: '4.9/5', label: 'Valoración' },
              { value: '24h', label: 'Envío express' },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center shrink-0">
                  <benefit.icon size={20} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Categorías"
          subtitle="Encuentra exactamente lo que necesitas"
          align="center"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Productos destacados"
          subtitle="La tecnología más popular del momento"
          align="left"
          action={
            <Link to="/shop" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1">
              Ver todos <ArrowRight size={16} />
            </Link>
          }
        />
        <ProductGrid products={featuredProducts} />
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 sm:p-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-indigo-200 text-sm font-semibold uppercase tracking-wider">
                Oferta especial
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-2">
                Hasta 20% OFF en audífonos premium
              </h2>
              <p className="text-indigo-200 text-sm max-w-md">
                Sony, Bose, Apple y más. Aprovecha descuentos exclusivos en la mejor línea de audio del mercado.
              </p>
            </div>
            <Link to="/shop?category=headphones">
              <Button
                variant="secondary"
                size="lg"
                className="!bg-white !text-indigo-700 hover:!bg-indigo-50 whitespace-nowrap shadow-xl !border-transparent"
              >
                Ver ofertas
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Lo que dicen nuestros clientes"
          subtitle="Miles de personas confían en Palacios Tech para su tecnología del día a día"
          align="center"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            Más que una tienda, somos tu aliado tecnológico. Cada producto pasa por control de calidad y cuenta con soporte especializado.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                emoji: '🔒',
                title: 'Compra segura',
                desc: 'Pagos encriptados y protección total en cada transacción.',
              },
              {
                emoji: '🏆',
                title: 'Solo marcas premium',
                desc: 'Trabajamos directamente con fabricantes y distribuidores autorizados.',
              },
              {
                emoji: '🔄',
                title: 'Devolución fácil',
                desc: '30 días para cambios o devoluciones sin complicaciones.',
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center p-6">
                <span className="text-4xl mb-4">{item.emoji}</span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
