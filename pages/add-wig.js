import { useState } from "react";
import { db } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";

export default function AddWig() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [description, setDescription] = useState("");
  const [length, setLength] = useState("");
  const [texture, setTexture] = useState("");
  const [color, setColor] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleImageUpload = async () => {
    if (!imageFile) return null;

    const formData = new FormData();
    formData.append("image", imageFile);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=a50ab9ce33c051eeb48b10e132cc75e2`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    return data.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const imageUrl = await handleImageUpload();
      if (!imageUrl) throw new Error("Image upload failed");

      await addDoc(collection(db, "wigs"), {
        name,
        price,
        imageUrl,
        description,
        length,
        texture,
        color,
      });

      setMessage("Wig added successfully!");
      setName("");
      setPrice("");
      setImageFile(null);
      setDescription("");
      setLength("");
      setTexture("");
      setColor("");
    } catch (err) {
      setMessage(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-lg"
      >
        <h1 className="text-2xl font-bold mb-4 text-pink-700">Add New Wig</h1>

        <input
          type="text"
          placeholder="Wig name"
          className="border p-2 w-full mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Length (e.g. 18 inches)"
          className="border p-2 w-full mb-3"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Texture (e.g. Curly, Straight)"
          className="border p-2 w-full mb-3"
          value={texture}
          onChange={(e) => setTexture(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Color (e.g. Natural Black)"
          className="border p-2 w-full mb-3"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          required
        />

        <input
          type="file"
          accept="image/*"
          className="border p-2 w-full mb-3"
          onChange={(e) => setImageFile(e.target.files[0])}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-pink-600 text-white w-full py-2 rounded hover:bg-pink-700"
        >
          {loading ? "Uploading..." : "Add Wig"}
        </button>

        {message && (
          <p className="mt-3 text-center text-sm text-green-600">{message}</p>
        )}
      </form>
    </div>
  );
}
