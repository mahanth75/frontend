import { useState } from "react";
import API from "../api";

function Cart() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const placeOrder = async (productId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await API.post(`/orders/buyer/${user.id}/product/${productId}?quantity=1`);
      alert("Order placed successfully");
      removeItem(productId);
    } catch (err) {
      alert("Order failed");
      console.log(err);
    }
  };

  return (
    <div>
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-box">Your cart is empty</div>
      ) : (
        <div className="grid">
          {cart.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.imageUrl || "https://images.unsplash.com/photo-1610030469983-98e550d6193c"} alt={item.productName} />
              <h3>{item.productName}</h3>
              <p>{item.category}</p>
              <h3>₹{item.price}</h3>
              <button onClick={() => placeOrder(item.id)}>Place Order</button>
              <button className="danger-btn" onClick={() => removeItem(item.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;