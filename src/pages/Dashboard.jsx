import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    campaigns: 0,
    feedback: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [products, orders, campaigns, feedback] = await Promise.all([
          API.get("/products"),
          API.get("/orders"),
          API.get("/campaigns"),
          API.get("/feedback"),
        ]);

        setStats({
          products: products.data.length,
          orders: orders.data.length,
          campaigns: campaigns.data.length,
          feedback: feedback.data.length,
        });
      } catch (err) {
        console.log(err);
      }
    };

    loadStats();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p className="muted">Handloom Fashion Global Marketplace Overview</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.products}</h3>
          <p>Total Products</p>
        </div>

        <div className="stat-card">
          <h3>{stats.orders}</h3>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h3>{stats.campaigns}</h3>
          <p>Campaigns</p>
        </div>

        <div className="stat-card">
          <h3>{stats.feedback}</h3>
          <p>Feedback</p>
        </div>
      </div>

      <div className="welcome-panel">
        <h2>Hello, {user?.fullName}</h2>
        <p>
          You are logged in as <b>{user?.role}</b>. This dashboard helps manage
          products, orders, campaigns, buyers, artisans, and feedback.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;