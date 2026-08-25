import ProductCard from './ProductCard'

function ProductGrid({ products, wishlist, onToggleWishlist, onAddToCart }) {
  if (!products.length) {
    return <p className="empty-state">No pieces found. Try another search.</p>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlist.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductGrid
