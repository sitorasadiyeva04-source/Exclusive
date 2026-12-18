function Header({
  wishlistCount = 16,
  cartCount = 0,
  searchQuery = "",
  onSearchChange,
  onHeaderAction,
}) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a
          href="#top"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            onSearchChange("");
            onHeaderAction("Открыт раздел Exclusive");
          }}
        >
          Exclusive
        </a>

        <nav className="nav">
          <a href="#home" onClick={(e) => { e.preventDefault(); onHeaderAction("Home"); }}>
            Home
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); onHeaderAction("Contact"); }}>
            Contact
          </a>
          <a href="#about" onClick={(e) => { e.preventDefault(); onHeaderAction("About"); }}>
            About
          </a>
          <a href="#signup" onClick={(e) => { e.preventDefault(); onHeaderAction("Sign Up"); }}>
            Sign Up
          </a>
        </nav>

        <div className="header-right">
          <div className="search-box">
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <button
              type="button"
              className="search-btn"
              aria-label="Search"
              onClick={() =>
                onHeaderAction(
                  searchQuery ? `Поиск: "${searchQuery}"` : "Введите название товара"
                )
              }
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            aria-label="Wishlist"
            onClick={() => onHeaderAction(`В избранном товаров: ${wishlistCount}`)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5">
              <path d="M12 21s-7-4.5-9.5-8.5C.5 9 2.5 5 6.5 5c2.2 0 3.7 1.2 4.5 2.5h2C13.8 6.2 15.3 5 17.5 5c4 0 6 4 4 7.5C19 16.5 12 21 12 21z" />
            </svg>
            {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Cart"
            onClick={() => onHeaderAction(`В корзине товаров: ${cartCount}`)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.5 12h11l2-8H6" />
            </svg>
            {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Account"
            onClick={() => onHeaderAction("Профиль пользователя")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.5-4 14.5-4 16 0" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;