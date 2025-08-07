import Link from "next/link";

export default function Success() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        🎉 Order Placed Successfully!
      </h1>
      <p className="mb-6">Thank you for shopping with Wig Shop.</p>
      <Link href="/products" className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">
        Continue Shopping
      </Link>
    </div>
  );
}
