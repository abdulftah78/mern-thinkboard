import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import notesRoutes from './src/routes/notesRoutes.js';
import { connectDB } from './src/config/db.js';
import rateLimiter from './src/middleware/rateLimiter.js';


// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;



// Middleware
app.use(cors({
  origin: "http://localhost:5173", // Allow requests from this origin
})); // Enable CORS
app.use(express.json());  // Parse JSON request bodies
app.use(rateLimiter); // Apply rate limiting middleware

// Routes
app.use("/api/notes", notesRoutes);


// Connect to the database
connectDB().then(() => {
  // Start the server
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on PORT: ${PORT}`);
  });
}).catch((error) => {
  console.error("❌ Failed to connect to the database:", error);
});



