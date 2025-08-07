import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import Link from "next/link";

export default function SellerDashboard() {
  const [wigs, setWigs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    price: "",
    imageUrl: "",
    description: "",
    color: "",
    length: "",
    type: "",
    
  });

  useEffect(() => {
    fetchWigs();
  }, []);

  const fetchWigs = async () => {
    const querySnapshot = await getDocs(collection(db, "wigs"));
    const wigList = querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
    setWigs(wigList);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this wig?")) {
      await deleteDoc(doc(db, "wigs", id));
      fetchWigs();
    }
  };

  const handleEdit = (wig) => {
    setEditingId(wig.id);
    setEditData({
      name: wig.name || "",
      price: wig.price || "",
      imageUrl: wig.imageUrl || "",
      description: wig.description || "",
      color: wig.color || "",
      length: wig.length || "",
      type: wig.type || "",
     
    });
  };

  const handleSave = async (id) => {
    await updateDoc(doc(db, "wigs", id), {
      name: editData.name,
      price: editData.price,
      imageUrl: editData.imageUrl,
      description: editData.description,
      color: editData.color,
      length: editData.length,
      type: editData.type,
      
    });
    setEditingId(null);
    fetchWigs();
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-pink-700">Seller Dashboard</h1>
        <Link
          href="/add-wig"
          className="bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700 transition"
        >
          ➕ Add Wig
        </Link>
      </div>

      {wigs.length === 0 ? (
        <p className="text-gray-600">No wigs available.</p>
      ) : (
        <div className="grid gap-6">
          {wigs.map((wig) => (
            <div
              key={wig.id}
              className="bg-white p-4 rounded-xl shadow-md flex flex-col sm:flex-row sm:justify-between sm:items-center transition hover:shadow-lg"
            >
              {editingId === wig.id ? (
                <div className="flex flex-col gap-3 w-full">
                  {[
                    { name: "name", type: "text", label: "Wig Name" },
                    { name: "price", type: "number", label: "Price (KSh)" },
                    { name: "imageUrl", type: "text", label: "Image URL" },
                    { name: "description", type: "text", label: "Description" },
                    { name: "color", type: "text", label: "Color" },
                    { name: "length", type: "text", label: "Length" },
                    { name: "type", type: "text", label: "Type (e.g. curly, straight)" },
                   
                  ].map((field) => (
                    <input
                      key={field.name}
                      type={field.type}
                      value={editData[field.name]}
                      onChange={(e) =>
                        setEditData({ ...editData, [field.name]: e.target.value })
                      }
                      className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-300"
                      placeholder={field.label}
                    />
                  ))}

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleSave(wig.id)}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                    >
                      💾 Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
                    >
                      ❌ Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4">
                    <img
                      src={wig.imageUrl}
                      alt={wig.name}
                       className="w-full max-h-48 object-cover rounded mb-4"
                    />
 
                    <div>
                      <h2 className="font-semibold text-lg">{wig.name}</h2>
                      <p className="text-pink-600 font-medium">KSh {wig.price}</p>
                      <p className="text-gray-600 text-sm">{wig.description}</p>
                      <p className="text-xs text-gray-500">
                        {wig.color} • {wig.length} • {wig.type} 
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 sm:mt-0">
                    <button
                      onClick={() => handleEdit(wig)}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(wig.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
