import { Navigate, Outlet } from "react-router-dom";

/**
 * Private Component - Route Guard
 */
const PrivateComponent = () => {
  // Check if user is authenticated by looking for user data in localStorage
  // This data is set during login/signup and cleared on logout
  const auth = localStorage.getItem("user");

  // Conditional rendering based on authentication status
  return auth ? <Outlet /> : <Navigate to="/signup" />;
};

export default PrivateComponent;
