import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * AddProduct Component
 * Handles product creation form with validation and API integration
 * Requires authentication (JWT token in localStorage)
 */
function AddProduct() {
  // State management for form fields
  const [name, setName] = useState(""); // Product name
  const [description, setDescription] = useState(""); // Product description
  const [price, setPrice] = useState(""); // Product price
  const [category, setCategory] = useState(""); // Product category
  const [error, setError] = useState(""); // Form validation error flag

  const navigate = useNavigate(); // Hook for programmatic navigation

  /**
   * Handle form submission for adding a new product
   * @param {Event} e - Form submit event
   */
  const handleAddProduct = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Debug: Log the inverse of name (for debugging purposes)
    console.log(!name);

    // Form validation - check if all fields are filled
    if (!name || !description || !price || !category) {
      setError(true); // Set error flag to show validation messages
      return false; // Stop execution if validation fails
    }

    // Debug: Log product data being sent
    console.log({ name, description, price, category });

    // Get user ID from localStorage (stored during login/registration)
    const userId = JSON.parse(localStorage.getItem("user"))._id;

    // Make API call to add product
    let result = await fetch("http://localhost:3002/api/add-product", {
      method: "POST", // HTTP method
      body: JSON.stringify({ name, description, price, category, userId }), // Product data
      headers: {
        "Content-Type": "application/json", // Indicate JSON payload
        Authorization: `bearer ${localStorage.getItem("token")}`, // JWT token for authentication
      },
    });

    // Parse JSON response from server
    result = await result.json();
    console.log(result); // Debug: Log server response

    // Navigate to home page (product list) after successful addition
    navigate("/");
  };

  return (
    <div>
      {/* Page Header */}
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>

      {/* Product Form */}
      <form action="">
        {/* Product Name Field */}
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
            onChange={(e) => setName(e.target.value)} // Update name state on change
            value={name} // Controlled component
          />
          {/* Conditional error message - shows only when error flag is true AND name is empty */}
          {error && !name && (
            <p className="text-red-500 text-xs italic">Name is required</p>
          )}
        </div>

        {/* Product Description Field */}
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
            onChange={(e) => setDescription(e.target.value)} // Update description state
            value={description} // Controlled component
          />
          {/* Conditional error message for description */}
          {error && !description && (
            <p className="text-red-500 text-xs italic">
              Description is required
            </p>
          )}
        </div>

        {/* Product Price Field */}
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
            type="number" // Number input type for price
            placeholder="Product Price"
            onChange={(e) => setPrice(e.target.value)} // Update price state
            value={price} // Controlled component
          />
          {/* Conditional error message for price */}
          {error && !price && (
            <p className="text-red-500 text-xs italic">Price is required</p>
          )}
        </div>

        {/* Product Category Field */}
        <div className="mb-4">
          <label
            className="block text-white text-sm font-bold mb-2"
            htmlFor="category"
          >
            Category
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white"
            id="category"
            type="text"
            placeholder="Product Category"
            onChange={(e) => setCategory(e.target.value)} // Update category state
            value={category} // Controlled component
          />
          {/* Conditional error message for category */}
          {error && !category && (
            <p className="text-red-500 text-xs italic">Category is required</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          type="submit"
          onClick={handleAddProduct} // Handle form submission
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
