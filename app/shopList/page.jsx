"use client";
import { useState } from "react";

export default function ShopList () {
  // Initial sample data (replace with API fetch)
  const initialProducts = [
    {
      id: 1,
      title: "Organic Face Wash",
      category: "Skincare",
      date: "2026-01-05",
      status: "In Stock",
      price: 25,
    },
    {
      id: 2,
      title: "Recycled Paper Notebook",
      category: "Stationery",
      date: "2026-01-08",
      status: "In Stock",
      price: 12,
    },
    {
      id: 3,
      title: "Eco Bamboo Toothbrush",
      category: "Dental",
      date: "2026-01-10",
      status: "Out of Stock",
      price: 8,
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    status: "",
    price: "",
  });

  // — SEARCH FILTERED LIST —
  const filteredList = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // — DELETE —
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  // — START EDIT —
  const handleEditStart = (product) => {
    setEditId(product.id);
    setFormData({
      title: product.title,
      category: product.category,
      status: product.status,
      price: product.price,
    });
  };

  // — SAVE EDIT —
  const handleEditSave = () => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === editId
          ? { ...p, ...formData, price: Number(formData.price) }
          : p
      )
    );
    setEditId(null);
  };

  return (
    <main className="bg-gray-900 text-gray-100 min-h-screen p-6">
      {/* HEADER + SEARCH */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Eco Product List</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 rounded bg-gray-800 placeholder-gray-400 text-gray-100 w-full max-w-xs"
        />
      </header>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm table-auto border-collapse">
          <thead className="bg-gray-800 text-gray-400 uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((p) => (
              <tr
                key={p.id}
                className="border-b border-gray-700 hover:bg-gray-800 transition"
              >
                {/* PRODUCT NAME */}
                <td className="px-4 py-3">
                  {editId === p.id ? (
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="w-full px-2 py-1 text-gray-900"
                    />
                  ) : (
                    p.title
                  )}
                </td>

                {/* CATEGORY */}
                <td className="px-4 py-3">
                  {editId === p.id ? (
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-2 py-1 text-gray-900"
                    />
                  ) : (
                    p.category
                  )}
                </td>

                {/* DATE */}
                <td className="px-4 py-3">{p.date}</td>

                {/* STATUS */}
                <td className="px-4 py-3">
                  {editId === p.id ? (
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value })
                      }
                      className="px-2 py-1 text-gray-900"
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  ) : (
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        p.status === "In Stock"
                          ? "bg-green-600 text-green-100"
                          : "bg-yellow-500 text-yellow-100"
                      }`}
                    >
                      {p.status}
                    </span>
                  )}
                </td>

                {/* PRICE */}
                <td className="px-4 py-3 text-right">
                  {editId === p.id ? (
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      className="w-16 px-2 py-1 text-gray-900"
                    />
                  ) : (
                    `$${p.price.toFixed(2)}`
                  )}
                </td>

                {/* ACTION BUTTONS */}
                <td className="px-4 py-3 text-center space-x-2">
                  {editId === p.id ? (
                    <>
                      <button
                        onClick={handleEditSave}
                        className="text-green-400 hover:text-green-200"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditId(null)}
                        className="text-yellow-400 hover:text-yellow-200"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditStart(p)}
                        className="text-blue-400 hover:text-blue-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-red-400 hover:text-red-200"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}

            {filteredList.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center text-gray-500 py-6"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
