import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

/**
 * ProductsList Component
 * Displays all products with search, delete, and update functionality
 * Requires authentication (JWT token in localStorage)
 */
const ProductsList = () => {
  // State to store array of products from API
  const [products, setProducts] = useState([]);

  /**
   * Fetch products when component mounts
   * Empty dependency array ensures this runs only once on component load
   */
  useEffect(() => {
    getProducts(); // Load all products on initial render
  }, []); // Empty array = run once after component mounts

  /**
   * Fetch all products from the API
   * Sends JWT token for authentication
   */
  const getProducts = async () => {
    // Make API call to get products with authorization header
    let result = await fetch("http://localhost:3002/api/products", {
      headers: {
        Authorization: `bearer ${localStorage.getItem("token")}`, // JWT token for authentication
      },
    });

    result = await result.json(); // Parse JSON response
    setProducts(result); // Update state with fetched products
  };

  /**
   * Delete a product by ID
   * @param {string} id - The product ID to delete
   */
  const deleteProduct = async (id) => {
    try {
      // Make DELETE request to API
      const response = await fetch(
        `http://localhost:3002/api/delete-product/${id}`,
        {
          method: "DELETE", // HTTP method for deletion
          headers: {
            Authorization: `bearer ${localStorage.getItem("token")}`, // Authentication token
          },
        },
      );

      const result = await response.json(); // Parse response
      console.log("Delete result:", result); // Debug: Log delete result

      // Check if deletion was successful
      if (response.ok) {
        alert("Product deleted successfully"); // Notify user
        getProducts(); // Refresh the product list
      } else {
        alert("Failed to delete product"); // Show error message
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product. Please check if backend is running.");
    }
  };

  //Handle search functionality with debounced search

  const handleSearch = async (e) => {
    const key = e.target.value; // Get search term from input

    try {
      if (key) {
        // If search term exists, fetch matching products
        const response = await fetch(
          `http://localhost:3002/api/search/${key}`,
          {
            headers: {
              Authorization: `bearer ${localStorage.getItem("token")}`,
            },
          },
        );
        const result = await response.json();
        setProducts(result); // Update products with search results
      } else {
        // If search is empty, show all products
        getProducts();
      }
    } catch (error) {
      console.error("Error searching products:", error);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <h1 className="text-2xl font-bold mb-4">Products List</h1>

      {/* Search Input Field */}
      <input
        type="text"
        onChange={handleSearch} // Trigger search on every keystroke
        className="py-4 w-full border border-indigo-950 rounded-lg px-3 mb-4"
        placeholder="Search Products ...."
      />

      {/* Conditional Rendering: Show products or empty message */}
      {products.length > 0 ? (
        // ✅ Products exist - display them in a list
        <ul className="space-y-4">
          {products.map((product) => (
            <li key={product._id} className="border p-4">
              {/* Product Name */}
              <h2 className="text-xl font-bold">{product.name}</h2>

              {/* Product Description */}
              <p>{product.description}</p>

              {/* Product Price - formatted with 2 decimal places */}
              <p className="text-lg font-bold">${product.price?.toFixed(2)}</p>

              {/* Product Category */}
              <p className="text-gray-500">Category: {product.category}</p>

              {/* Action Buttons */}
              <button
                className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 mr-2"
                onClick={() => deleteProduct(product._id)} // Delete button
              >
                Delete
              </button>

              <Link
                to={`/update-products/${product._id}`} // Navigate to update page with product ID
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
              >
                Update
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        //  No products - show message
        <p>No products available. Add some products first!</p>
      )}
    </div>
  );
};

export default ProductsList;
