import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/home" className="nav-brand">
        <img
          src="/Images/GAAFinder.png"
          alt="GAA Jersey Finder"
          className="nav-logo"
        />

        <div>
          <h2>GAA Jersey Finder</h2>
          <p>Wear Your County Colours</p>
        </div>
      </Link>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/jerseys">Browse</Link>
        <Link to="/add">My Jerseys</Link>
        <Link to="/mystery">Mystery</Link>
        <Link to="/" className="logout-button">Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;