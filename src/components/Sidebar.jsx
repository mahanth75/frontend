import { Link } from "react-router-dom";
import { FaHome, FaBox, FaPlus, FaShoppingCart, FaClipboardList, FaBullhorn, FaStar, FaUser } from "react-icons/fa";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="sidebar">
      <h2>🧵 Handloom</h2>

      <Link to="/dashboard"><FaHome /> Dashboard</Link>
      <Link to="/profile"><FaUser /> Profile</Link>

      {user?.role === "ADMIN" && (
        <>
          <Link to="/products"><FaBox /> Products</Link>
          <Link to="/orders"><FaClipboardList /> Orders</Link>
          <Link to="/campaigns"><FaBullhorn /> Campaigns</Link>
          <Link to="/feedback"><FaStar /> Feedback</Link>
        </>
      )}

      {user?.role === "ARTISAN" && (
        <>
          <Link to="/add-product"><FaPlus /> Add Product</Link>
          <Link to="/products"><FaBox /> Products</Link>
          <Link to="/orders"><FaClipboardList /> Orders</Link>
        </>
      )}

      {user?.role === "BUYER" && (
        <>
          <Link to="/products"><FaBox /> Shop</Link>
          <Link to="/cart"><FaShoppingCart /> Cart</Link>
          <Link to="/orders"><FaClipboardList /> Orders</Link>
          <Link to="/feedback"><FaStar /> Feedback</Link>
        </>
      )}

      {user?.role === "MARKETING_SPECIALIST" && (
        <>
          <Link to="/campaigns"><FaBullhorn /> Campaigns</Link>
          <Link to="/products"><FaBox /> Products</Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;