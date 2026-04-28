import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "BUYER",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();

    try {
      await API.post("/users/register", user);
      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
      console.log(err);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">

        <h2>Create Account</h2>
        <p className="muted">Join Handloom Global Marketplace</p>

        <form onSubmit={register} className="auth-form">

          <input
            name="fullName"
            placeholder="Full Name"
            value={user.fullName}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <select name="role" value={user.role} onChange={handleChange}>
            <option value="ADMIN">ADMIN</option>
            <option value="ARTISAN">ARTISAN</option>
            <option value="BUYER">BUYER</option>
            <option value="MARKETING_SPECIALIST">MARKETING_SPECIALIST</option>
          </select>

          <input
            name="country"
            placeholder="Country"
            value={user.country}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone"
            value={user.phone}
            onChange={handleChange}
          />

          <button>Register</button>

        </form>

        <p className="switch">
          Already have account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>

      </div>
    </div>
  );
}

export default Register;