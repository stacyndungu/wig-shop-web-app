import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchWigs = async () => {
      const querySnapshot = await getDocs(collection(db, "wigs"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(data);
    };

    fetchWigs();
  }, []);

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen p-6 bg-pink-50">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">Available Wigs</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
            <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full max-h-48 object-cover rounded mb-4"
            />


            <h2 className="text-xl font-bold mb-1">{product.name}</h2>
            <p className="text-pink-600 font-semibold text-lg mb-2">KSh {product.price}</p>
            <p className="text-gray-600 mb-4">{product.description || "No description provided."}</p>
            <button
              onClick={() => handleAddToCart(product)}
              className="bg-pink-600 text-white py-2 px-4 rounded hover:bg-pink-700 transition mt-auto"
            >
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
