import React, { useState } from "react";
function AddProduct() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const addProduct = async (e) => {
    e.preventDefault();

    console.log(!name);
    if (!name || !description || !price || !category) {
      setError(true);
      return false;
    }

    console.log({ name, description, price, category });
    const userId = JSON.parse(localStorage.getItem("user"))._id;
    let result = await fetch("http://localhost:3002/api/add-product", {
      method: "POST",
      body: JSON.stringify({ name, description, price, category, userId }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    console.log(result);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <form action="">
        <div className="mb-4">
          <label
            className="block text-white text-sm font-bold mb-2"
            htmlFor="name"
          >
            Name
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white "
            id="name"
            type="text"
            placeholder="Product Name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
          {error && !name && (
            <p className="text-red-500 text-xs italic">Name is required</p>
          )}
        </div>
        <div className="mb-4">
          <label
            className="block text-white text-sm font-bold mb-2"
            htmlFor="description"
          >
            Description
          </label>
          <textarea
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white resize-none"
            id="description"
            placeholder="Product Description"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
          />
          {error && !description && (
            <p className="text-red-500 text-xs italic">
              Description is required
            </p>
          )}
        </div>

        <div className="mb-4">
          <label
            className="block text-white text-sm font-bold mb-2"
            htmlFor="price"
          >
            Price
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white "
            id="price"
            type="number"
            placeholder="Product Price"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
          {error && !price && (
            <p className="text-red-500 text-xs italic">Price is required</p>
          )}
        </div>
        <div className="mb-4">
          <label
            className="block text-white text-sm font-bold mb-2"
            htmlFor="category"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
          >
            Category
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white"
            id="category"
            type="text"
            placeholder="Product Category"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
          />
          {error && !category && (
            <p className="text-red-500 text-xs italic">Category is required</p>
          )}
        </div>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          type="submit"
          onClick={addProduct}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
