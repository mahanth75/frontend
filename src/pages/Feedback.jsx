import { useEffect, useState } from "react";
import API from "../api";

function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [data, setData] = useState({
    buyerId: "",
    productId: "",
    rating: "",
    comment: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const loadFeedback = async () => {
    try {
      const res = await API.get("/feedback");
      setFeedbacks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  const addFeedback = async (e) => {
    e.preventDefault();

    try {
      await API.post(`/feedback/buyer/${data.buyerId}/product/${data.productId}`, {
        rating: Number(data.rating),
        comment: data.comment,
      });
      alert("Feedback added");
      loadFeedback();
    } catch (err) {
      alert("Feedback failed");
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h2>Feedback</h2>

      <form onSubmit={addFeedback} className="form">
        <input name="buyerId" placeholder="Buyer ID" value={data.buyerId} onChange={handleChange} required />
        <input name="productId" placeholder="Product ID" value={data.productId} onChange={handleChange} required />
        <input name="rating" type="number" min="1" max="5" placeholder="Rating 1-5" value={data.rating} onChange={handleChange} required />
        <textarea name="comment" placeholder="Comment" value={data.comment} onChange={handleChange}></textarea>
        <button>Add Feedback</button>
      </form>

      <div className="cards">
        {feedbacks.map((f) => (
          <div className="card" key={f.id}>
            <h3>⭐ {f.rating}/5</h3>
            <p>{f.comment}</p>
            <p><b>Buyer:</b> {f.buyer?.fullName}</p>
            <p><b>Product:</b> {f.product?.productName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Feedback;