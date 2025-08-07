import { useEffect, useState } from "react";
import { db, auth } from "../firebase/config";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import Link from "next/link";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setLoggedIn(true);
        const ordersRef = doc(db, "orders", user.uid);
        const ordersSnap = await getDoc(ordersRef);
        if (ordersSnap.exists()) {
          setOrders(ordersSnap.data().orders || []);
        }
      } else {
        setLoggedIn(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const clearOrders = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const ordersRef = doc(db, "orders", user.uid);
    await updateDoc(ordersRef, { orders: [] });
    setOrders([]);
  };

  if (loading) {
    return <p className="p-6">Loading your orders...</p>;
  }

  if (!loggedIn) {
    return (
      <div className="p-6">
        <p className="mb-4">You must be logged in to view your orders.</p>
        <Link href="/login" className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">
          Go to Login
        </Link>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="p-6">
        <p className="mb-4">You have no orders yet.</p>
        <Link href="/products" className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order, idx) => (
          <div key={idx} className="bg-white p-4 rounded shadow">
            <h2 className="font-bold text-lg mb-2">Order #{idx + 1}</h2>
            <p className="text-sm text-gray-600 mb-2">
              Date: {new Date(order.date).toLocaleString()}
            </p>
            <p className="font-semibold mb-3">Total: KSh{order.total}</p>
            <ul className="mb-3">
              {order.items.map((item, i) => (
                <li key={i} className="border-b py-1">
                  {item.name} - KSh{item.price} × {item.quantity}
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500">
              Shipping to: {order.customerName}, {order.address}, {order.phone}
            </p>
          </div>
        ))}
      </div>

      {/* Clear Orders Button */}
      <div className="mt-8 text-center">
        <button
          onClick={clearOrders}
          className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 font-semibold transition"
        >
          Clear All Orders
        </button>
      </div>
    </div>
  );
}
