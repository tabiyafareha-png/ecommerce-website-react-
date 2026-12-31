
import { useState } from 'react';
import './App.css';
import Header from "./Header";

function App() {
 const [cartItems, setCartItems] = useState([]);
const [showCart, setShowCart] = useState(false);

const addToCart = (product) => {
  setCartItems((current) => {
    const existing = current.find(
      (item) => item.id === product.id
    );

    if (existing) {
      return current.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...current, { ...product, quantity: 1 }];
  });
};

const updateQuantity = (id, amount) => {
  setCartItems((current) =>
    current
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

const totalItems = cartItems.reduce(
  (total, item) => total + item.quantity, 0
);

const totalPrice = cartItems.reduce(
  (total, item) => total + item.price * item.quantity, 0
);


  return (
    <>
      <Header
  cart={totalItems}
  onCartClick={() => setShowCart(!showCart)}
/>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover your style</h1>
          <p>Elegance begins with the right outfit.</p>
          <button>Shop Now</button>
        </div>

        <div className="hero-image">
          <img src="/images/hero.jpg" alt="Fashion collection" />
        </div>
      </section>

      {/* Products Section */}
      <section className="products">
        <h2>Our Collection</h2>
        <p>Explore our latest styles</p>

        <div className="product-container">

          <div className="product-card">
            <img src="/images/product-1.jpg" alt="Dress" />
            <h3>Elegant Outfit</h3>
            <p>Rs. 3,500</p>
            <button onClick={() => addToCart({
  id: 1,
  name: "Elegant Outfit",
  price: 3500,
  image: "/images/product-1.jpg"
})}>
  Add to Cart
</button>
          </div>

          <div className="product-card">
            <img src="/images/product2.jpg" alt="Dress" />
            <h3>Classic Style</h3>
            <p>Rs. 4,000</p>
           <button onClick={() => addToCart({
  id: 2,
  name:"Classic Style",
  price: 4000,
  image: "/images/product2.jpg"
})}>
  Add to Cart
</button>
          </div>

          <div className="product-card">
            <img src="/images/product3.jpg" alt="Dress" />
            <h3>Luxury Outfit</h3>
            <p>Rs. 4,500</p>
            <button onClick={() => addToCart({
  id: 3,
  name:"Luxury Outfit",
  price: 4500,
  image: "/images/product3.jpg"
})}>
  Add to Cart
</button>
          </div>

        </div>
      </section>

{showCart && (
  <section className="cart-section">
    <h2>Your Shopping Cart</h2>

    {cartItems.length === 0 ? (
      <p>Your cart is empty.</p>
    ) : (
      <>
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />

           <div>
  <h3>{item.name}</h3>
  <p>Rs. {item.price.toLocaleString()}</p>

  <button onClick={() => updateQuantity(item.id, -1)}>
    −
  </button>

  <span> {item.quantity} </span>

  <button onClick={() => updateQuantity(item.id, 1)}>
    +
  </button>

  <button onClick={() =>
    setCartItems((current) =>
      current.filter((product) => product.id !== item.id)
    )
  }>
    Remove
  </button>
</div>
          </div>
        ))}

        <h3>
          Total: Rs. {totalPrice.toLocaleString()}
        </h3>
      </>
    )}
  </section>
)}


      {/* Categories Section */}
      <section className="categories">
        <h2>Explore Our Collections</h2>
        <p>Discover styles made for every mood and moment.</p>

        <div className="category-container">

          <div className="category-card">
            <img src="/images/product1.jpg" alt="Dresses" />
            <h3>Dresses</h3>
            <p>Elegant pieces designed to make every occasion special.</p>
          </div>

          <div className="category-card">
            <img src="/images/product2.jpg" alt="Casual Wear" />
            <h3>Casual Wear</h3>
            <p>Effortless comfort and style for your everyday moments.</p>
          </div>

          <div className="category-card">
            <img src="/images/product3.jpg" alt="Luxury Wear" />
            <h3>Luxury Wear</h3>
            <p>Refined designs that bring elegance to your wardrobe.</p>
          </div>

          <div className="category-card">
            <img src="/images/product4.jpg" alt="Evening Wear" />
            <h3>Evening Wear</h3>
            <p>Make every evening memorable with timeless elegance.</p>
          </div>

          <div className="category-card">
            <img src="/images/product5.jpg" alt="Traditional Wear" />
            <h3>Traditional Wear</h3>
            <p>Celebrate timeless traditions with beautiful designs.</p>
          </div>

          <div className="category-card">
            <img src="/images/product6.jpg" alt="Modern Wear" />
            <h3>Modern Wear</h3>
            <p>Contemporary styles for a fresh and confident look.</p>
          </div>

          <div className="category-card">
            <img src="/images/product7.jpg" alt="Party Wear" />
            <h3>Party Wear</h3>
            <p>Stand out with stunning styles made for celebrations.</p>
          </div>

          <div className="category-card">
            <img src="/images/product8.jpg" alt="Accessories" />
            <h3>Accessories</h3>
            <p>The perfect finishing touches to complete your look.</p>
          </div>

          <div className="category-card">
            <img src="/images/product9.jpg" alt="New Arrivals" />
            <h3>New Arrivals</h3>
            <p>Discover the latest styles and refresh your wardrobe.</p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-image">
          <img src="/images/hero.jpg" alt="Luna Boutique" />
        </div>

        <div className="about-content">
          <h2>About Luna Boutique</h2>
          <p>
            At Luna Boutique, we believe every outfit tells a story.
            Our collection brings together elegance, comfort and
            timeless fashion to make every moment special.
          </p>
          <button>Discover More</button>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Get In Touch</h2>
        <p>We would love to hear from you!</p>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="button">Send Message</button>
        </form>
      </section>
      {/* Footer Section */}
<footer className="footer">

  <div className="footer-container">

    <div className="footer-about">
      <h2>Luna Boutique</h2>
      <p>
        Bringing elegance and timeless fashion
        to your everyday style.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#products">Shop</a>
      <a href="#about">About Us</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-links">
      <h3>Customer Care</h3>
      <a href="#">Shipping Policy</a>
      <a href="#">Return & Exchange</a>
      <a href="#">Privacy Policy</a>
      <a href="#">FAQs</a>
    </div>

    <div className="footer-contact">
      <h3>Get In Touch</h3>
      <p>Email: hello@lunaboutique.com</p>
      <p>Karachi, Pakistan</p>
      <p>Follow us for more updates.</p>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Luna Boutique. All rights reserved.</p>
  </div>

</footer>

    </>
  );
}

export default App;
