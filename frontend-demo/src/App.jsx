import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./Components/Nav";
import Footer from "./Components/Footer";
import SignUp from "./Components/SignUp";
import Login from "./Components/Login";
import PrivateComponent from "./Components/PrivateComponent";
import AddProduct from "./Components/AddProduct";
import ProductsList from "./Components/ProductsList";
import UpdateProduct from "./Components/UpdateProduct";

/**
 * Main App Component
 * Sets up routing and layout structure for the entire application
 * Includes: Navigation, Main Content Area, Footer
 * Implements protected routes for authenticated users
 */
function App() {
  return (
    <Router>
      {/* Main app container with flex layout for sticky footer */}
      <div className="min-h-screen flex flex-col">
        {/* Navigation Bar - Visible on all pages */}
        <Nav />

        {/* Main Content Area - Grows to push footer down */}
        <div className="container mx-auto p-4 flex-grow">
          <Routes>
            {/* ========== PROTECTED ROUTES ========== */}
            {/* These routes require user to be logged in */}
            <Route element={<PrivateComponent />}>
              <Route path="/" element={<ProductsList />} />
              <Route path="/add-products" element={<AddProduct />} />
              <Route path="/update-products/:id" element={<UpdateProduct />} />
              <Route path="/profile" element={<h1>Profile Page</h1>} />
            </Route>

            {/* ========== PUBLIC ROUTES ========== */}
            {/* These routes are accessible without login */}
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>

        {/* Footer - Stays at bottom due to flex layout */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
