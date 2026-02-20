import React from 'react';

function HomePage({
  username,
  products,
  cart,
  addToCart,
  removeFromCart,
  handleLogout,
}) {
  return (
    <>
      <header className="App-header">
        <h1>E-Commerce</h1>
        <div className="auth-container">
          <div>
            <span>Welcome, {username}!</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>

      <main className="container">
        <div className="products-section">
          <h2>Products</h2>
          <div className="products-grid">
            {products.map((p) => (
              <div key={p.id} className="product-card">
                <h3>{p.name}</h3>
                <p>${p.price}</p>
                <button onClick={() => addToCart(p)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h2>Your Cart</h2>
          {cart.length > 0 ? (
            <div className="cart-items">
              {cart.map((p) => (
                <div key={p.id} className="cart-item">
                  <span>
                    {p.name} - ${p.price}
                  </span>
                  <button onClick={() => removeFromCart(p.id)}>Remove</button>
                </div>
              ))}
            </div>
          ) : (
            <p>Your cart is empty.</p>
          )}
        </div>
      </main>
    </>
  );
}

export default HomePage;