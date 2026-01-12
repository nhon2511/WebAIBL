import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: "15px" }}>
        Home
      </Link>
      <Link to="/analyze" style={{ color: "#fff", marginRight: "15px" }}>
        Analyze
      </Link>
      <Link to="/verify" style={{ color: "#fff", marginRight: "15px" }}>
        Verify
      </Link>
      <Link to="/history" style={{ color: "#fff", marginRight: "15px" }}>
        History
      </Link>
      <Link to="/about" style={{ color: "#fff" }}>
        About
      </Link>
    </nav>
  );
}
