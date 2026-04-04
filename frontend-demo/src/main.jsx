// Imports the StrictMode component from React library
import { StrictMode } from "react";

// Imports the createRoot function for React 18+ rendering
import { createRoot } from "react-dom/client";

// Imports global CSS styles for the entire app
import "./App.css";

// Imports the main App component from App.jsx file
import App from "./App.jsx";

// Creates a React root at the DOM element with id "root"
createRoot(document.getElementById("root"))
  // Renders the StrictMode wrapper containing App
  .render(
    // StrictMode activates development-only checks and warnings
    <StrictMode>
      {/* App is the root component of your application */}
      <App />
    </StrictMode>,
  );
