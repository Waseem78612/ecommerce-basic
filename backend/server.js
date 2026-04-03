// Import required dependencies
import express from 'express';           // Web framework for Node.js
import cors from 'cors';                 // Enable CORS for cross-origin requests
import dotenv from 'dotenv';             // Load environment variables from .env file
import bcrypt from 'bcrypt';             // For password hashing (ADD THIS)
import connectDB from './db/database.js'; // Database connection function
import User from './db/user.js';          // User model/schema
import Product from './db/product.js';    // Product model/schema
import jwt from 'jsonwebtoken';           // JWT for authentication tokens

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB database
connectDB();

// JWT secret key - use environment variable or fallback (fallback not recommended for production)
const jwtKey = process.env.JWT_SECRET || "your_jwt_secret_key";

// Number of salt rounds for bcrypt (higher = more secure but slower)
const SALT_ROUNDS = 10;

// Initialize Express application
const app = express();

// Middleware setup
app.use(cors());              // Allow cross-origin requests from frontend
app.use(express.json());      // Parse JSON request bodies

// ==================== PUBLIC ROUTES (No authentication required) ====================

/**
 * Health check / Welcome route
 * GET /
 * Response: Simple welcome message
 */
app.get("/", (req, res) => {
  res.send("Hello World");
});

/**
 * User Registration
 * POST /api/register
 * Body: { username, email, password }
 * Creates new user with HASHED password and returns JWT token
 */
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).send({ message: "User already exists with this email or username" });
    }

    // ✅ HASH the password before saving to database
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create new user instance with hashed password
    const newUser = new User({
      username,
      email,
      password: hashedPassword  // Store HASHED password, not plain text!
    });

    let result = await newUser.save();      // Save user to database
    result = result.toObject();              // Convert to plain object
    delete result.password;                  // Remove password from response for security

    // Generate JWT token for the new user (expires in 2 hours)
    jwt.sign({ result }, jwtKey, { expiresIn: "2h" }, (err, token) => {
      if (err) {
        res.status(500).send({ message: "Error in token generation" });
      } else {
        res.status(201).send({ result, auth: token });  // Send user data and token
      }
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).send({ message: "Registration failed", error: error.message });
  }
});

/**
 * User Login
 * POST /api/login
 * Body: { email, password }
 * Authenticates user by comparing password with hashed version and returns JWT token
 */
app.post('/api/login', async (req, res) => {
  console.log(req.body);  // Debug: log request body

  // Validate required fields
  if (req.body.email && req.body.password) {
    // ✅ Find user by email (include password field for comparison)
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(401).send({ message: "Invalid email or password" });
    }

    // ✅ Compare plain text password with hashed password in database
    const isPasswordValid = await bcrypt.compare(req.body.password, user.password);

    if (!isPasswordValid) {
      return res.status(401).send({ message: "Invalid email or password" });
    }

    // Password is correct! Create user object without password for token
    const userWithoutPassword = {
      _id: user._id,
      username: user.username,
      email: user.email
    };

    // Generate JWT token for authenticated user (expires in 3 days)
    jwt.sign({ user: userWithoutPassword }, jwtKey, { expiresIn: "3d" }, (err, token) => {
      if (err) {
        res.status(500).send({ message: "Error in token generation" });
      } else {
        res.send({ user: userWithoutPassword, auth: token });  // Send user data and token
      }
    });
  } else {
    res.status(400).send({ message: "Email and password are required" });
  }
});

/**
 * Add new product
 * POST /api/add-product
 * Requires: JWT token in Authorization header
 * Body: { name, description, price, category, userId }
 */
app.post('/api/add-product', verifyToken, async (req, res) => {
  try {
    const { name, description, price, category, userId } = req.body;
    const product = new Product({ name, description, price, category, userId });
    let result = await product.save();  // Save product to database
    res.status(201).send(result);
  } catch (error) {
    res.status(500).send({ message: "Failed to add product", error: error.message });
  }
});

/**
 * Get all products
 * GET /api/products
 * Requires: JWT token in Authorization header
 * Returns list of all products
 */
app.get('/api/products', verifyToken, async (req, res) => {
  try {
    const products = await Product.find();  // Fetch all products from database

    if (products.length > 0) {
      res.send(products);
    } else {
      res.status(404).send({ message: "No products found" });
    }
  } catch (error) {
    res.status(500).send({ message: "Failed to fetch products", error: error.message });
  }
});

/**
 * Delete product by ID
 * DELETE /api/delete-product/:id
 * Requires: JWT token in Authorization header
 * Params: id - Product ID to delete
 */
app.delete('/api/delete-product/:id', verifyToken, async (req, res) => {
  try {
    const result = await Product.deleteOne({ _id: req.params.id });

    if (result.deletedCount > 0) {
      res.send({ message: "Product deleted successfully", result });
    } else {
      res.status(404).send({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).send({ message: "Failed to delete product", error: error.message });
  }
});

/**
 * Get single product by ID
 * GET /api/product/:id
 * Requires: JWT token in Authorization header
 * Params: id - Product ID to fetch
 */
app.get('/api/product/:id', verifyToken, async (req, res) => {
  try {
    const result = await Product.findOne({ _id: req.params.id });

    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "No product found" });
    }
  } catch (error) {
    res.status(500).send({ message: "Failed to fetch product", error: error.message });
  }
});

/**
 * Update product by ID
 * PUT /api/update-product/:id
 * Requires: JWT token in Authorization header
 * Params: id - Product ID to update
 * Body: Any product fields to update
 */
app.put('/api/update-product/:id', verifyToken, async (req, res) => {
  try {
    console.log("Updating product ID:", req.params.id);
    console.log("Update data:", req.body);

    // Update the product with new data
    const result = await Product.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );

    console.log("Update result:", result);

    // Send appropriate response based on update result
    if (result.modifiedCount > 0) {
      // Product was successfully modified
      res.json({
        success: true,
        message: "Product updated",
        result
      });
    } else if (result.matchedCount > 0) {
      // Product found but no changes made (same data)
      res.json({
        success: true,
        message: "No changes made",
        result
      });
    } else {
      // Product ID not found in database
      res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * Search products by name, description, or category
 * GET /api/search/:key
 * Requires: JWT token in Authorization header
 * Params: key - Search term (case-insensitive)
 */
app.get('/api/search/:key', verifyToken, async (req, res) => {
  try {
    // Search using regex for case-insensitive matching on multiple fields
    let result = await Product.find({
      "$or": [
        { name: { $regex: req.params.key, $options: "i" } },        // Search by name
        { description: { $regex: req.params.key, $options: "i" } }, // Search by description
        { category: { $regex: req.params.key, $options: "i" } }     // Search by category
      ]
    });
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: "Search failed", error: error.message });
  }
});

/*
 * Verifies the token in Authorization header before allowing access to protected routes
 */
function verifyToken(req, res, next) {
  let token = req.headers['authorization'];  // Get token from Authorization header
  console.log("middleware token:", token);

  if (token) {
    // Remove "Bearer " prefix to get actual token
    token = token.split(" ")[1];
    console.log("middleware token after split:", token);

    // Verify the token using JWT secret key
    jwt.verify(token, jwtKey, (err, valid) => {
      if (err) {
        // Token is invalid or expired
        res.status(401).send({ message: "Unauthorized request" });
      } else {
        // Token is valid, proceed to route handler
        next();
      }
    });
  } else {
    // No token provided in request
    res.status(403).send({ message: "Token is not provided" });
  }
}

const PORT = process.env.PORT || 5000;  // Use environment port or default to 5000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});