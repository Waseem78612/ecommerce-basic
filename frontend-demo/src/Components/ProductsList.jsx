import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const ProductsList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);
  const getProducts = async () => {
    let result = await fetch("http://localhost:3002/api/products");
    result = await result.json();
    setProducts(result);
  };

  const deleteProduct = async (id) => {
    let result = await fetch(`http://localhost:3002/api/delete-product/${id}`, {
      method: "DELETE",
    });
    result = await result.json();
    console.log(result);
    if (result) {
      alert("Product deleted successfully");
    } else {
      alert("Failed to delete product");
    }
    getProducts(); // Refresh the product list after deletion
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products List</h1>
      {/* Products will be displayed here */}
      {products.length > 0 ? (
        <ul className="space-y-4">
          {products.map((product) => (
            <li key={product._id} className="border p-4">
              <h2 className="text-xl font-bold">{product.name}</h2>
              <p>{product.description}</p>
              <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
              <p className="text-gray-500">Category: {product.category}</p>
              <button
                className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                onClick={() => deleteProduct(product._id)}
              >
                Delete
              </button>
              {/* Add an Edit button here if needed */}
              <Link
                to={`/update-products/${product._id}`}
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
              >
                Update
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No products available.</p>
      )}
    </div>
  );
};

export default ProductsList;
