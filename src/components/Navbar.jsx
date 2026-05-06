import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userInfo"));

  const logout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="brand">
        <Link to="/">SwiftShoes</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* Always show for non-admins or guests */}
        {(!user || (user && !user.isAdmin)) && (
          <>
            <Link to="/cart">Cart</Link>
            <Link to="/myorders">My Orders</Link>
          </>
        )}

        {/* Admin links */}
        {user && user.isAdmin && (
          <>
            <Link to="/admin">Admin</Link>
            <Link to="/orders-received">Orders Received</Link>
          </>
        )}


        {/* Auth links */}
        {user ? (
          <button onClick={logout} className="logout-btn">Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
