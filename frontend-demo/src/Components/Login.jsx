import React, { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Login Component
 * Handles user authentication with email and password
 * Redirects to home page if already logged in or after successful login
 */
const Login = () => {
  // State management for form fields
  const [email, setEmail] = useState(""); // Store email input value
  const [password, setPassword] = useState(""); // Store password input value
  const navigate = useNavigate(); // Hook for programmatic navigation

  /**
   * Check if user is already logged in
   * If user data exists in localStorage, redirect to home page
   * Runs once when component mounts
   */
  useEffect(() => {
    const auth = localStorage.getItem("user"); // Check for existing user session
    if (auth) {
      navigate("/"); // Redirect to home page if already logged in
    }
  }, []); // Empty dependency array = runs only once on component mount

  /**
   * Handle form submission for user login
   * @param {Event} e - Form submit event
   */
  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent default form submission (page refresh)
    console.log("Login:", { email, password }); // Debug: Log login attempt

    // Make API call to login endpoint
    const response = await fetch("http://localhost:3002/api/login", {
      method: "POST", // HTTP method for sending data
      headers: {
        "Content-Type": "application/json", // Indicate we're sending JSON data
      },
      body: JSON.stringify({ email, password }), // Convert credentials to JSON string
    });

    const result = await response.json(); // Parse JSON response from server

    // Check if authentication was successful (token received)
    if (result.auth) {
      // Store user data in localStorage (persists across page refreshes)
      localStorage.setItem("user", JSON.stringify(result));

      // Store JWT token separately for API authorization
      localStorage.setItem("token", result.auth);

      // Navigate to home page after successful login
      navigate("/");
    } else {
      // Show error message for invalid credentials
      alert("Please enter correct details");
    }
  };

  return (
    <div className="flex items-center justify-center transition-colors duration-300">
      {/* Login Card Container */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-md">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
          Login
        </h2>

        {/* Login Form */}
        <form>
          {/* Email Input Field */}
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email" // HTML5 email validation
              value={email} // Controlled component - value from state
              onChange={(e) => setEmail(e.target.value)} // Update state on change
              className="w-full px-3 py-2 border rounded-md text-gray-900 dark:text-white bg-white dark:bg-gray-700"
              placeholder="Enter your email"
              required // HTML5 required validation
            />
          </div>

          {/* Password Input Field */}
          <div className="mb-6">
            <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password" // Hides input characters
              value={password} // Controlled component - value from state
              onChange={(e) => setPassword(e.target.value)} // Update state on change
              className="w-full px-3 py-2 border rounded-md text-gray-900 dark:text-white bg-white dark:bg-gray-700"
              placeholder="Enter your password"
              required // HTML5 required validation
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit" // Triggers form submission
            onClick={handleLogin} // Handle login on click
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition duration-200 font-medium cursor-pointer disabled:opacity-50"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
