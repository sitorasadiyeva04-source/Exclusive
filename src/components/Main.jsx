import Card from "./card.jsx";

function Main({ items = [], onAddToCart, onMoveAll }) {
  return (
    <main className="main">
      <div className="container">
        <div className="main-top">
          <h2 className="main-title">Products</h2>
          <button type="button" className="move-btn" onClick={onMoveAll}>
            Move All To Bag
          </button>
        </div>

        <div className="grid">
          {items.map((item) => (
            <Card
              key={item.id}
              img={item.img}
              name={item.name}
              price={item.price}
              aksiya={item.aksiya}
              reting={item.reting}
              onAdd={() => onAddToCart(item.name)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Main;