import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

/**
 * UpdateProduct Component
 * Allows users to edit existing product details
 * Fetches current product data and submits updates to API
 */
function UpdateProduct() {
  // State management for form fields
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const params = useParams(); // Get URL parameters (product ID)
  const navigate = useNavigate(); // Hook for programmatic navigation

  /**
   * Fetch product details when component mounts
   * Populates form fields with existing product data
   */
  useEffect(() => {
    getProductDetail();
  }, []); // Empty dependency array = run once on mount

  /**
   * Get product details from API by ID
   * Populates form fields for editing
   */
  const getProductDetail = async () => {
    try {
      console.log("Fetching product with ID:", params.id);

      // Make API call to get single product
      let result = await fetch(
        `http://localhost:3002/api/product/${params.id}`,
        {
          headers: {
            Authorization: `bearer ${localStorage.getItem("token")}`, // Authentication token
          },
        },
      );

      result = await result.json(); // Parse JSON response
      console.log("Product data:", result);

      // Populate form fields with product data
      setName(result.name || "");
      setDescription(result.description || "");
      setPrice(result.price || "");
      setCategory(result.category || "");
    } catch (error) {
      console.error("Error fetching product:", error);
      alert("Failed to load product");
    }
  };

  //Handle form submission to update product

  const handleUpdate = async (e) => {
    e.preventDefault(); // Prevent page reload

    console.log("Updating product with data:", {
      name,
      description,
      price,
      category,
    });

    try {
      // Make API call to update product
      let result = await fetch(
        `http://localhost:3002/api/update-product/${params.id}`,
        {
          method: "PUT", // HTTP method for updates
          body: JSON.stringify({ name, description, price, category }), // Updated product data
          headers: {
            "Content-Type": "application/json", // Sending JSON data
            Authorization: `bearer ${localStorage.getItem("token")}`, // Authentication token
          },
        },
      );

      console.log("Response status:", result.status);
      result = await result.json(); // Parse response
      console.log("Update response:", result);

      // Check if update was successful
      if (result.acknowledged === true || result.modifiedCount > 0) {
        alert("Product updated successfully!");
        console.log("Navigating to home page...");
        navigate("/"); // Redirect to products list
      } else {
        alert("Failed to update product. Response: " + JSON.stringify(result));
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Error updating product: " + error.message);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <h1 className="text-2xl font-bold mb-4">Update Product</h1>

      {/* Update Form */}
      <form>
        {/* Product Name Field */}
        <div className="mb-4">
          <label className="block text-white text-sm font-bold mb-2">
            Name
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white"
            type="text"
            placeholder="Product Name"
            onChange={(e) => setName(e.target.value)}
            value={name}
            required
          />
        </div>

        {/* Product Description Field */}
        <div className="mb-4">
          <label className="block text-white text-sm font-bold mb-2">
            Description
          </label>
          <textarea
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white resize-none"
            placeholder="Product Description"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            required
          />
        </div>

        {/* Product Price Field */}
        <div className="mb-4">
          <label className="block text-white text-sm font-bold mb-2">
            Price
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white"
            type="number"
            placeholder="Product Price"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            required
          />
        </div>

        {/* Product Category Field */}
        <div className="mb-4">
          <label className="block text-white text-sm font-bold mb-2">
            Category
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white"
            type="text"
            placeholder="Product Category"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
            required
          />
        </div>

        {/* Submit Button - No loading state */}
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
