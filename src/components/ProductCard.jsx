import { useState } from "react";

// Product component (can add to cart)
function Product({ product, onAddToCart }) {
  return (
    <div className="product">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
}

// Cart component (displays items)
function Cart({ cartItems, onRemoveFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <div className="cart">
      <h2>Cart ({cartItems.length})</h2>
      {cartItems.length === 0 && <p>Cart is empty</p>}
      {cartItems.map((item, index) => (
        <div key={index}>
          {item.name} - ${item.price}
          <button onClick={() => onRemoveFromCart(index)}>Remove</button>
        </div>
      ))}
      <strong>Total: ${total}</strong>
    </div>
  );
}

// App component (state lifted here)
function ShoppingApp() {
  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Mouse', price: 25 },
    { id: 3, name: 'Keyboard', price: 75 }
  ];
  
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  
  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };
  
  return (
    <div>
      <h1>My Store</h1>
      <div className="products">
        {products.map(product => (
          <Product key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
      <Cart cartItems={cart} onRemoveFromCart={removeFromCart} />
    </div>
  );
}


export default ShoppingApp