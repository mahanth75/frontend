import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/users/login", loginData);
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Login success as " + res.data.role);
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid email or password");
      console.log(err);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Welcome Back</h2>
        <p className="muted">Login to Handloom Global Marketplace</p>

        <form onSubmit={login} className="auth-form">
          <input
            name="email"
            placeholder="Email"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            required
          />

          <button>Login</button>
        </form>

        <p className="switch">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>

        <p className="switch">
          <span onClick={() => navigate("/")}>Back to Home</span>
        </p>
      </div>
    </div>
  );
}

export default Login;