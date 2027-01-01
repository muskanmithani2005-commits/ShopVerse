import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
  <h1>Shop Smart, Shop Better</h1>

  <h2>Discover Amazing Products</h2>

  <p>
    Discover the latest Fashion, Electronics, Shoes, Watches and more at
    unbeatable prices.
  </p>

  <button>Shop Now</button>
</div>

      <div className="hero-image">
        <img
  src="/hero-banner.png"
  alt="Fashion, electronics, shoes and watches"
/>
      </div>
    </section>
  );
}

export default Hero;