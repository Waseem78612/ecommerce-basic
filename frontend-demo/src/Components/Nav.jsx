import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
  const auth = localStorage.getItem("user");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signup");
  };

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-lg font-bold">MyApp</div>
        <div>
          {auth ? (
            <ul className="flex space-x-4">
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
                <Link
                  to="/update-products"
                  className="text-white hover:text-gray-300"
                >
                  Update Products
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-white hover:text-gray-300">
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="text-white hover:text-gray-300"
                  onClick={handleLogout}
                >
                  Logout ({JSON.parse(auth).username})
                </Link>
              </li>
            </ul>
          ) : (
            <ul className="flex space-x-4">
              {" "}
              {/* Changed: Added ul with flex styling */}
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
