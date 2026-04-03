import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
  const auth = localStorage.getItem("user");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // Clear all stored data
    navigate("/login"); // Redirect to login page (not signup)
  };

  const getUsername = () => {
    if (!auth) return "";
    try {
      const userData = JSON.parse(auth);
      return userData.username || userData.user?.username || "User";
    } catch (error) {
      console.error("Error parsing user data:", error);
      return "User";
    }
  };

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-lg font-bold">MyApp</div>

        <div>
          {auth ? (
            <ul className="flex space-x-4 items-center">
              <li>
                <Link to="/" className="text-white hover:text-gray-300">
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/add-products"
                  className="text-white hover:text-gray-300"
                >
                  Add Products
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-white hover:text-gray-300">
                  Profile
                </Link>
              </li>
              <li>
                {/* Use button instead of Link for logout */}
                <button
                  onClick={handleLogout}
                  className="text-white hover:text-gray-300 cursor-pointer"
                >
                  Logout ({getUsername()})
                </button>
              </li>
            </ul>
          ) : (
            <ul className="flex space-x-4">
              <li>
                <Link to="/signup" className="text-white hover:text-gray-300">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-white hover:text-gray-300">
                  Login
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Nav;
