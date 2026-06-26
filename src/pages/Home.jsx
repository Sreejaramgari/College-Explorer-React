function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>College Explorer</h1>

          <p>
            Discover top colleges, compare rankings,
            fees, and courses to choose the best
            institution for your future.
          </p>

          <a href="/colleges" className="hero-btn">
            Explore Colleges
          </a>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose College Explorer?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Rankings</h3>
            <p>View top-ranked colleges across India.</p>
          </div>

          <div className="feature-card">
            <h3>Courses</h3>
            <p>Explore available programs and branches.</p>
          </div>

          <div className="feature-card">
            <h3>Fees</h3>
            <p>Compare fee structures easily.</p>
          </div>

          <div className="feature-card">
            <h3>Location</h3>
            <p>Find colleges by city and state.</p>
          </div>
        </div>
      </section>

      <section className="college-gallery">
        <h2>Top Institutions</h2>

        <div className="gallery">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585"
            alt="College"
          />

          <img
            src="https://www.collegechalo.com/news/wp-content/uploads/2021/09/AIIMSNewDelhi.jpg"
            alt="College"
          />

          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f"
            alt="College"
          />
        </div>
      </section>

    </div>
  );
}

export default Home;