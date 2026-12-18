import { useState } from "react";
import "./index.css";
import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import { products } from "./data/products.js";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState("");

  function showNotice(text) {
    setNotice(text);
    setTimeout(() => {
      setNotice((prev) => (prev === text ? "" : prev));
    }, 2000);
  }

  function handleAddToCart(productName) {
    setCartCount((prev) => prev + 1);
    showNotice(`Добавлено в корзину: ${productName}`);
  }

  function handleMoveAll() {
    setCartCount((prev) => prev + filteredProducts.length);
    showNotice(`Перенесено товаров в корзину: ${filteredProducts.length}`);
  }

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div>
      <Header
        wishlistCount={products.length}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onHeaderAction={showNotice}
      />

      {notice && <div className="toast">{notice}</div>}

      <Main
        items={filteredProducts}
        onAddToCart={handleAddToCart}
        onMoveAll={handleMoveAll}
      />
    </div>
  );
}

export default App;