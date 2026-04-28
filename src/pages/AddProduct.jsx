import { useState } from "react";
import API from "../api";

function AddProduct() {
  const [artisanId, setArtisanId] = useState("");
  const [product, setProduct] = useState({
    productName: "",
    category: "",
    fabricType: "",
    region: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      await API.post(`/products/artisan/${artisanId}`, {
        ...product,
        price: Number(product.price),
        stockQuantity: Number(product.stockQuantity),
      });
      alert("Product added");
      setProduct({
        productName: "",
        category: "",
        fabricType: "",
        region: "",
        description: "",
        price: "",
        stockQuantity: "",
        imageUrl: "",
      });
    } catch (err) {
      console.log(err);
      alert("Add product failed. Check artisan id.");
    }
  };

  return (
    <div className="container">
      <h2>Add Product</h2>

      <form onSubmit={addProduct} className="form">
        <input placeholder="Artisan User ID" value={artisanId} onChange={(e) => setArtisanId(e.target.value)} required />
        <input name="productName" placeholder="Product Name" value={product.productName} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={product.category} onChange={handleChange} required />
        <input name="fabricType" placeholder="Fabric Type" value={product.fabricType} onChange={handleChange} />
        <input name="region" placeholder="Region" value={product.region} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange}></textarea>
        <input name="price" type="number" placeholder="Price" value={product.price} onChange={handleChange} required />
        <input name="stockQuantity" type="number" placeholder="Stock Quantity" value={product.stockQuantity} onChange={handleChange} required />
        <input name="imageUrl" placeholder="Image URL" value={product.imageUrl} onChange={handleChange} />
        <button>Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;