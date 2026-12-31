
function Header({ cart, onCartClick }) {
  return (
    <header>
      <h2>Luna Boutique</h2>

      <nav>
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>

      <button onClick={onCartClick}>
        Cart 🛒 ({cart})
      </button>
    </header>
  );
}

export default Header;

