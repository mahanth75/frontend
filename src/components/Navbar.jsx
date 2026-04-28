import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="navbar-top">
      <div>
        <h3>Welcome, {user?.fullName}</h3>
        <p>{user?.role}</p>
      </div>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;