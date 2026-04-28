import { useEffect, useState } from "react";
import API from "../api";

function Products() {
  const [products, setProducts] = useState([]);
  const [buyerId, setBuyerId] = useState("");
  const [quantity, setQuantity] = useState(1);

  const loadProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
      alert("Cannot load products");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const placeOrder = async (productId) => {
    if (!buyerId) {
      alert("Enter buyer id");
      return;
    }

    try {
      await API.post(`/orders/buyer/${buyerId}/product/${productId}?quantity=${quantity}`);
      alert("Order placed");
      loadProducts();
    } catch (err) {
      console.log(err);
      alert("Order failed");
    }
  };

  return (
    
    <div className="container">
      <h2>Products</h2>

      <div className="order-box">
        <input placeholder="Buyer ID" value={buyerId} onChange={(e) => setBuyerId(e.target.value)} />
        <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
      </div>

      <div className="grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.imageUrl || "https://images.unsplash.com/photo-1610030469983-98e550d6193c"} alt={p.productName} />
            <h3>{p.productName}</h3>
            <p><b>Category:</b> {p.category}</p>
            <p><b>Fabric:</b> {p.fabricType}</p>
            <p><b>Region:</b> {p.region}</p>
            <p>{p.description}</p>
            <h3>₹{p.price}</h3>
            <p>Stock: {p.stockQuantity}</p>
            <button onClick={() => placeOrder(p.id)}>Buy Now</button>
            <button onClick={() => placeOrder(p.id)}>Buy Now</button>
<button
  onClick={() => {
    const oldCart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = oldCart.find((item) => item.id === p.id);

    if (exists) {
      alert("Already in cart");
      return;
    }

    const updatedCart = [...oldCart, p];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert("Added to cart");
  }}
>
  Add to Cart
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;