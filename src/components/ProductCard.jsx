function ProductCard({ product, isWishlisted, onToggleWishlist, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          className={isWishlisted ? 'wishlist-button selected' : 'wishlist-button'}
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>
      <div className="product-meta">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <p className="product-price">${product.price}</p>
      </div>
      <button className="add-button" type="button" onClick={() => onAddToCart(product)}>
        Add to bag <span aria-hidden="true">+</span>
      </button>
    </article>
  )
}

export default ProductCard
