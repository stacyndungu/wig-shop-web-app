import Link from "next/link";
import { auth } from "../firebase/config";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { motion } from "framer-motion";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-left">
        <Link href="/" className="nav-logo">Wig Shop 🛍️</Link>
        {user && (
          <>
            <Link href="/products" className="nav-link">Products</Link>
            <Link href="/cart" className="nav-link">Cart</Link>
            <Link href="/my-orders" className="nav-link">My Orders</Link>
            <Link href="/seller-dashboard" className="nav-link">Seller Dashboard</Link>
            <Link href="/wig-tips" className="nav-link">Wig Tips</Link>
          </>
        )}
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <span className="nav-email">{user.email}</span>
            <motion.button whileHover={{ scale: 1.05 }} onClick={handleLogout}>
              Logout
            </motion.button>
          </>
        ) : (
          <>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link href="/login"><button>Login</button></Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link href="/signup"><button className="btn-primary">Sign Up</button></Link>
            </motion.div>
          </>
        )}
      </div>
    </motion.nav>
  );
}
