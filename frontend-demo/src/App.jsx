import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import Nav from "./Components/Nav";
import Footer from "./Components/Footer";
import SignUp from "./Components/SignUp";
import Login from "./Components/Login";
import PrivateComponent from "./Components/PrivateComponent";
import AddProduct from "./Components/AddProduct";
import ProductsList from "./Components/ProductsList";
import UpdateProduct from "./Components/UpdateProduct";
function App() {
  return (
    <>
      <Router>
        <Nav />
        <div className="container mx-auto p-4">
          <Routes>
            <Route element={<PrivateComponent />}>
              <Route path="/" element={<ProductsList />} />

              <Route path="/add-products" element={<AddProduct />} />

              <Route path="/update-products/:id" element={<UpdateProduct />} />

              <Route path="/profile" element={<h1>Profile</h1>} />

              <Route path="/logout" element={<h1>Logout</h1>} />
            </Route>
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </Router>
      <Footer />
    </>
  );
}

export default App;
