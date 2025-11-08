import express from 'express';
import connectDB from '../config/db.js';
import authRoutes from "../routes/auth.routes.js";
import bookRoutes from "../routes/book.routes.js";
import orderRoutes from "../routes/order.routes.js"
import aiRoutes from "../routes/ai.routes.js"

const app = express();
app.use(express.json());

app.use("/api/auth",authRoutes)
app.use("/api/books",bookRoutes)
app.use("/api/order", orderRoutes)
app.use("/api/ai", aiRoutes)

connectDB()

const PORT = 3000;

//get api
app.get("/",(req, res) => {
    res.send("Bookstore Api is running");
});


// Start server msg
app.listen(PORT,() => {
    console.log(`Server is running at ${PORT}`);
});