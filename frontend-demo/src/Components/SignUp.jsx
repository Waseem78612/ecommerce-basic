import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/**
 * SignUp Component
 * Handles new user registration
 * Redirects to home page if already logged in or after successful registration
 */
const SignUp = () => {
  // State management for form fields
  const [username, setUsername] = useState(""); // Store username input
  const [email, setEmail] = useState(""); // Store email input
  const [password, setPassword] = useState(""); // Store password input
  const navigate = useNavigate(); // Hook for programmatic navigation

  /**
   * Check if user is already logged in
   * If user data exists in localStorage, redirect to home page
   * Prevents logged-in users from accessing signup page
   */
  useEffect(() => {
    const auth = localStorage.getItem("user"); // Check for existing user session
    if (auth) {
      navigate("/"); // Redirect to home page if already logged in
    }
  }, [navigate]); // Re-run if navigate function changes

  /**
   * Handle form submission for user registration
   * @param {Event} e - Form submit event
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission (page refresh)

    // Make API call to register endpoint
    let result = await fetch("http://localhost:3002/api/register", {
      method: "POST", // HTTP method for creating data
      headers: {
        "Content-Type": "application/json", // Indicate we're sending JSON data
      },
      body: JSON.stringify({ username, email, password }), // Convert user data to JSON string
    });

    result = await result.json(); // Parse JSON response from server
    console.log("API Response:", result); // Debug: Log full API response
    console.log(result); // Debug: Log response data

    // Store user data in localStorage (persists across page refreshes)
    localStorage.setItem("user", JSON.stringify(result.user));

    // Navigate to home page after successful registration
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Page Header */}
      <h1 className="text-3xl font-bold mb-6">Sign Up</h1>

      {/* Registration Form */}
      <form className="bg-white p-6 rounded-lg shadow-md">
        {/* Username Input Field */}
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="username"
          >
            Username
          </label>
          <input
            type="text"
            id="username"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Username"
            value={username} // Controlled component - value from state
            onChange={(e) => setUsername(e.target.value)} // Update state on change
          />
        </div>

        {/* Email Input Field */}
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="email"
          >
            Email
          </label>
          <input
            type="email" // HTML5 email validation
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Email"
            value={email} // Controlled component - value from state
            onChange={(e) => setEmail(e.target.value)} // Update state on change
          />
        </div>

        {/* Password Input Field */}
        <div className="mb-6">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            type="password" // Hides input characters for security
            id="password"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Password"
            value={password} // Controlled component - value from state
            onChange={(e) => setPassword(e.target.value)} // Update state on change
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={handleSubmit} // Handle form submission
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUp;
