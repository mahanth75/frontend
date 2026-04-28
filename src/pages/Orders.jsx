import { useEffect, useState } from "react";
import API from "../api";

function Orders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.log(err);
      alert("Cannot load orders");
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status?status=${status}`);
      alert("Status updated");
      loadOrders();
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="container">
      <h2>Orders</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Buyer</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.buyer?.fullName}</td>
              <td>{o.product?.productName}</td>
              <td>{o.quantity}</td>
              <td>₹{o.totalAmount}</td>
              <td>{o.orderStatus}</td>
              <td>
                <button onClick={() => updateStatus(o.id, "SHIPPED")}>Shipped</button>
                <button onClick={() => updateStatus(o.id, "DELIVERED")}>Delivered</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;