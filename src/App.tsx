import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/layout/Hero';
import { ProductCard } from '@/components/products/ProductCard';
import { PlaceholderPage } from '@/components/common/PlaceholderPage';
import { products } from '@/data/products';
import { Footer } from '@/components/layout/Footer';

function Home() {
  return (
    <>
      <Hero />
    </>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route
              path="/products"
              element={
                <section className="px-6 pt-32 pb-20">
                  <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((p, i) => (
                      <ProductCard key={p.slug} product={p} index={i} />
                    ))}
                  </div>
                </section>
              }
            />
            <Route path="/products/:slug" element={<PlaceholderPage title="Product details" subtitle="The full product page arrives in phase 3." />} />
            <Route path="/categories" element={<PlaceholderPage />} />
            <Route path="/about" element={<PlaceholderPage title="About the studio" subtitle="Our story is coming in a later phase." />} />
            <Route path="/contact" element={<PlaceholderPage title="Contact" subtitle="Contact options are coming in a later phase." />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
