// src/App.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "./features/products/productSlice";

function App() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    stock: "",
    price: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!formData.name || !formData.stock) return;
    dispatch(
      addProduct({
        name: formData.name,
        category: formData.category,
        stock: Number(formData.stock),
        price: Number(formData.price),
      })
    );
    setFormData({ name: "", category: "", stock: "", price: "" });
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      stock: product.stock,
      price: product.price,
    });
    setEditId(product.id);
  };

  const handleUpdate = () => {
    if (!editId) return;
    dispatch(
      updateProduct({
        id: editId,
        updatedData: {
          name: formData.name,
          category: formData.category,
          stock: Number(formData.stock),
          price: Number(formData.price),
        },
      })
    );
    setFormData({ name: "", category: "", stock: "", price: "" });
    setEditId(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
    if (editId === id) {
      setFormData({ name: "", category: "", stock: "", price: "" });
      setEditId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8 px-4">
      <div className="bg-blue-700 text-white text-center py-4 px-6 rounded-t-2xl w-full max-w-3xl shadow-md">
        <h1 className="text-3xl font-bold">Inventory Management</h1>
      </div>

      {/* Product Form */}
      <div className="bg-white w-full max-w-3xl p-6 rounded-b-2xl shadow-md">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {editId ? (
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
            >
              Save Update
            </button>
            <button
              onClick={() => {
                setFormData({ name: "", category: "", stock: "", price: "" });
                setEditId(null);
              }}
              className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
          >
            Add Product
          </button>
        )}
      </div>

      {/* Product List */}
      <div className="w-full max-w-3xl mt-8">
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {items.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow-md rounded-xl p-4 mb-4 flex justify-between items-center"
          >
            <div>
              <h2 className="text-lg font-semibold text-blue-700">
                {p.name}
              </h2>
              <p className="text-gray-600">
                {p.category} • {p.stock} pcs • ₹{p.price}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(p)}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
