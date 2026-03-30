import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function UpdateProduct() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getProductDetail();
  }, []);

  const getProductDetail = async () => {
    let result = await fetch(`http://localhost:3002/api/product/${params.id}`);
    result = await result.json();
    setName(result.name);
    setDescription(result.description);
    setPrice(result.price);
    setCategory(result.category);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    console.log({ name, description, price, category });
    let result = await fetch(
      `http://localhost:3002/api/update-product/${params.id}`,
      {
        method: "PUT",
        body: JSON.stringify({ name, description, price, category }),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    result = await result.json();
    console.log(result);

    navigate("/"); // Redirect to home page after updating the product
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Update Product</h1>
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
        </div>

        <div className="mb-4">
          <label
            className="block text-white text-sm font-bold mb-2 "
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
        </div>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          type="submit"
          onClick={handleUpdate}
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default UpdateProduct;
