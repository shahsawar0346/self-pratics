import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=20")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.error("Error loading products:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          Shop<span>Ease</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="cart-button">
          🛒 Cart
        </button>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span>WELCOME TO SHOPEASE</span>

          <h1>
            Find Everything Here
            <br />
            <strong>You Love</strong>
          </h1>

          <p>
            Discover amazing products at great prices.
            Shop your favorite products from our collection.
          </p>

          <a href="#products" className="shop-button">
            Shop Now →
          </a>
        </div>
      </section>

      {/* Products */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Popular Products</h2>
        </div>

        {loading ? (
          <div className="loading">
            <h2>Loading products...</h2>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />
                </div>

                <div className="product-info">
                  <small>{product.category}</small>

                  <h3>{product.title}</h3>

                  <p>
                    {product.description.slice(0, 70)}...
                  </p>

                  <div className="product-row">
                    <strong>
                      ${product.price}
                    </strong>

                    <span>
                      ⭐ {product.rating}
                    </span>
                  </div>

                  <button className="add-button">
                    + Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="features">
        <div>
          <h3>🚚 Free Shipping</h3>
          <p>Free shipping on orders over $50</p>
        </div>

        <div>
          <h3>🔒 Secure Payment</h3>
          <p>Your payment information is safe</p>
        </div>

        <div>
          <h3>↩️ Easy Returns</h3>
          <p>30-day easy return policy</p>
        </div>

        <div>
          <h3>💬 24/7 Support</h3>
          <p>We're always here to help</p>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <span>ABOUT US</span>

        <h2>
          Shopping made <strong>simple.</strong>
        </h2>

        <p>
          ShopEase is a modern e-commerce platform
          designed to make your online shopping
          experience simple, fast and enjoyable.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact">
        <div>
          <h2>
            Shop<span>Ease</span>
          </h2>

          <p>
            Your favorite place to shop online.
          </p>
        </div>

        <div>
          <h3>Contact</h3>

          <p>📧 info@shopease.com</p>
          <p>📞 +92 300 1234567</p>
          <p>📍 Pakistan</p>
        </div>
      </footer>
    </div>
  );
}

export default App;