import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Establish connection to MongoDB using the URI from environment variables
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database Name: ${conn.connection.name}`);
  } catch (error) {
    // Log error and exit the process if connection fails
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Handle connection events
// Triggered when MongoDB connection is lost
mongoose.connection.on('disconnected', () => {
  console.log('🔌 MongoDB disconnected');
});

// Triggered when MongoDB successfully reconnects after disconnection
mongoose.connection.on('reconnected', () => {
  console.log('🔄 MongoDB reconnected');
});

export default connectDB;