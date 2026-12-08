import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/home">Home</Link>
      <Link to="/jerseys">Browse Jerseys</Link>
      <Link to="/add">Add Jersey</Link>
      <Link to="/mystery">Mystery Jersey</Link>
      <Link to="/">Logout</Link>
    </nav>
  );
}

export default Navbar;