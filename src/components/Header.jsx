function Header({ cartCount, searchQuery, onSearchChange }) {

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Myntra home">
        <span className="brand-mark">M</span>
        <span>myntra</span>
      </a>

      <nav className="main-nav" aria-label="Primary navigation">
        <a className="active" href="#new-in">New</a>
        <a href="#shop">Trending</a>
        <a href="#journal">Sale</a>
      </nav>

      <div className="header-actions">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search for products, brands and more"
            aria-label="Search for products, brands and more"
          />
        </label>
        <button className="icon-button" type="button" aria-label="Open wishlist">♡</button>
        <button className="bag-button" type="button" aria-label={`${cartCount} items in bag`}>
          Bag <span>{cartCount}</span>
        </button>
      </div>
    </header>
  )
}

export default Header
