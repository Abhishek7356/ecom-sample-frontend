import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  const addProduct = async () => {
    await axios.post("http://localhost:5000/api/products", {
      name,
      price: 100,
      description: "test"
    });
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Products</h1>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={addProduct}>Add</button>

      {products.map(p => (
        <div key={p._id}>{p.name}</div>
      ))}
    </div>
  );
}

export default App;