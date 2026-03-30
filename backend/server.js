import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db/database.js';
import User from './db/user.js';
import Product from './db/product.js';
// import authRoutes from './routes/auth.js';

dotenv.config();
connectDB();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body
  const newUser = new User(req.body);
  let result = await newUser.save()
  result = result.toObject()
  delete result.password
  res.send(result)
});
app.post('/api/login', async (req, res) => {
  console.log(req.body);
  if (req.body.email && req.body.password) {
    const user = await User.findOne({ email: req.body.email }).select("-password");
    if (user) {
      res.send(user);
    } else {
      res.send({ message: "No user found" });
    }
  } else {
    res.send({ message: "email and password are required" });
  }
});
app.post('/api/add-product', async (req, res) => {
  const { name, description, price, category, userId } = req.body;
  const product = new Product({ name, description, price, category, userId });
  let result = await product.save();
  res.send(result);
});
app.get('/api/products', async (req, res) => {
  const products = await Product.find();
  if (products.length > 0) {
    res.send(products);
  } else {
    res.send({ message: "No products found" });
  }
});
app.delete('/api/delete-product/:id', async (req, res) => {
  const result = await Product.deleteOne({ _id: req.params.id });
  res.send(result);
});
app.get('/api/product/:id', async (req, res) => {
  const result = await Product.findOne({
    _id: req.params.id

  });
  if (result) {
    res.send(result);
  } else {
    res.send({ message: "No product found" });
  }
});

app.put('/api/update-product/:id', async (req, res) => {
  const result = await Product.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );
  res.send(result);
});
app.get('/api/search/:key', async (req, res) => {
  let result = await Product.find({
    "$or": [
      { name: { $regex: req.params.key, $options: "i" } },
      { description: { $regex: req.params.key, $options: "i" } },
      { category: { $regex: req.params.key, $options: "i" } }
    ]
  });
  res.send(result);
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});