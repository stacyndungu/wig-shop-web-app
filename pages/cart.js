import { useEffect, useState } from "react";
import Link from "next/link";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(localCart);
  }, []);

  // Save cart to localStorage
  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Quantity controls
  const increaseQty = (index) => {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity = (updatedCart[index].quantity || 1) + 1;
    saveCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cartItems];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      saveCart(updatedCart);
    }
  };

  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    saveCart(updatedCart);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">No items in cart.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                {/* Image */}
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                )}

                {/* Info */}
                <div className="flex-1">
                  <h2 className="font-bold text-lg">{item.name}</h2>
                  <p className="text-pink-600 font-semibold">KSh {item.price}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 font-semibold"
                    onClick={() => decreaseQty(idx)}
                  >
                    −
                  </button>
                  <span>{item.quantity || 1}</span>
                  <button
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 font-semibold"
                    onClick={() => increaseQty(idx)}
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 font-semibold"
                  onClick={() => removeItem(idx)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 text-right font-bold text-xl text-pink-700">
            Total: KSh {totalPrice.toFixed(2)}
          </div>

          {/* Checkout */}
          <div className="mt-6 text-center">
            <Link
              href="/checkout"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-full shadow-md hover:shadow-lg hover:from-purple-600 hover:to-purple-800 font-bold transition duration-300"
            >
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
