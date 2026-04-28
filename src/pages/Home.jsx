import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <nav className="home-nav">
        <h2>Handloom Global</h2>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-btn">Register</Link>
        </div>
      </nav>

      <section className="home-hero">
        <div className="hero-text">
          <h1>Promote Handloom Fashion Products to Global Buyers</h1>
          <p>
            A global marketplace that helps artisans sell unique handmade
            fashion products to buyers around the world.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">Get Started</Link>
            <Link to="/login" className="secondary-btn">Login</Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c"
            alt="Handloom fashion"
          />
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Admin</h3>
          <p>Manage platform users, orders, roles, and content accuracy.</p>
        </div>

        <div className="feature-card">
          <h3>Artisan</h3>
          <p>List handloom products, manage stock, and reach global buyers.</p>
        </div>

        <div className="feature-card">
          <h3>Buyer</h3>
          <p>Browse, purchase, track orders, and share product feedback.</p>
        </div>

        <div className="feature-card">
          <h3>Marketing</h3>
          <p>Create campaigns and promote handloom products globally.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;