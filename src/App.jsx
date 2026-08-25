import { useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryRail from './components/CategoryRail'
import ProductGrid from './components/ProductGrid'
import './App.css'
import MyCategory from './components/MyCategory'
import Footer from './components/Footer'
import Categories from './components/Categories'
import Navbar from './components/Navbar'
import { products } from './data/products'


function App() {
  const [cartCount, setCartCount] = useState(0)
  const [wishlist, setWishlist] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory
    const search = searchQuery.toLowerCase()
    return matchesCategory && `${product.name} ${product.category}`.toLowerCase().includes(search)
  }), [activeCategory, searchQuery])

  const toggleWishlist = (productId) => {
    setWishlist((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId])
  }

  return (
    <div className="storefront">
      <div className="announcement">Flat 20% off on your first order <span>Use code: FIRST20</span></div>
      <Header cartCount={cartCount} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Navbar/>
      <main>
        <Hero />
        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">Curated for you</p><h2>Trending now</h2></div>
            <a className="text-link" href="#shop">View all <span aria-hidden="true">↗</span></a>
          </div>
          <CategoryRail activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          <ProductGrid products={visibleProducts} wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddToCart={() => setCartCount((count) => count + 1)} />
        </section>
        <MyCategory />
        <Categories />

      </main>
      <Footer />
    </div>
  )
}

export default App
