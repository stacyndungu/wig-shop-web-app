import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { db, auth } from "../firebase/config";
import { doc, getDoc, setDoc, updateDoc, arrayUnion, deleteDoc } from "firebase/firestore";

export default function Checkout() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

useEffect(() => {
  const fetchCart = async () => {
    const user = auth.currentUser;

    // 🧠 Try Local Storage FIRST — works for guests
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];

    if (user) {
      try {
        const cartRef = doc(db, "carts", user.uid);
        const cartSnap = await getDoc(cartRef);
        if (cartSnap.exists()) {
          const firestoreCart = cartSnap.data().items || [];
          setCartItems(firestoreCart.length ? firestoreCart : localCart);
        } else {
          setCartItems(localCart);
        }
      } catch (err) {
        console.error("Error fetching Firestore cart:", err.message);
        setCartItems(localCart);
      }
    } else {
      setCartItems(localCart);
    }
  };

  fetchCart();
}, []);


  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return alert("Your cart is empty.");

    setLoading(true);

    const orderData = {
      customerName: name,
      address,
      phone,
      items: cartItems,
      total: cartItems.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0),
      date: new Date().toISOString()
    };

    try {
      const user = auth.currentUser;
      if (user) {
        const ordersRef = doc(db, "orders", user.uid);
        const ordersSnap = await getDoc(ordersRef);
        if (ordersSnap.exists()) {
          await updateDoc(ordersRef, {
            orders: arrayUnion(orderData)
          });
        } else {
          await setDoc(ordersRef, {
            orders: [orderData]
          });
        }
        // Clear Firestore cart
        await deleteDoc(doc(db, "carts", user.uid));
      } else {
        // Guest orders won't be saved (class project limitation)
        localStorage.removeItem("cart");
      }

      router.push("/success");
    } catch (err) {
      alert("Error processing order: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">Checkout</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <form onSubmit={handleCheckout} className="bg-white p-6 rounded shadow-md max-w-lg">
          <h2 className="text-xl font-bold mb-4">Shipping Information</h2>

          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 w-full mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Address"
            className="border p-2 w-full mb-3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="border p-2 w-full mb-3"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <h2 className="text-xl font-bold mt-4 mb-2">Order Summary</h2>
          <ul className="mb-4">
            {cartItems.map((item, idx) => (
              <li key={idx} className="border-b py-2">
                {item.name} - ${item.price} × {item.quantity}
              </li>
            ))}
          </ul>
          <p className="font-bold mb-4">
            Total: ${cartItems.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0)}
          </p>

          <button
            type="submit"
            disabled={loading}
            className="bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        </form>
      )}
    </div>
  );
}
