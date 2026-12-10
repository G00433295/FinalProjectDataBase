import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      <div className="homepage">
        <h1>GAA Jersey Finder</h1>
        <h2>Wear Your County Colours</h2>
        <p>Find your favourite GAA jerseys from across Ireland.</p>

        <Link to="/jerseys" className="home-button">
          Browse Jerseys
        </Link>
      </div>

      <div className="featured">
        <h2>Featured Jerseys</h2>
        <p>Explore some of Ireland's county jerseys</p>

        <div className="featured-grid">

          <div className="featured-card">
            <img src="/Images/GalwayH.avif" alt="Galway" />
            <h3>Galway</h3>
            <p>Home Jersey</p>
          </div>

          <div className="featured-card">
            <img src="/Images/DublinH.jpg" alt="Dublin" />
            <h3>Dublin</h3>
            <p>Home Jersey</p>
          </div>

          <div className="featured-card">
            <img src="/Images/KerryH.jpg" alt="Kerry" />
            <h3>Kerry</h3>
            <p>Home Jersey</p>
          </div>

          <div className="featured-card">
            <img src="/Images/MayoH.jpg" alt="Mayo" />
            <h3>Mayo</h3>
            <p>Home Jersey</p>
          </div>

        </div>
      </div>

      <footer className="home-footer">
        <p>GAA Jersey Finder | 2026</p>
        <p>Celebrating Ireland's County Colours</p>
      </footer>
    </div>
  );
}

export default HomePage;