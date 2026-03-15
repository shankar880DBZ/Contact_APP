import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import { connectDB } from "./config/database.js";
import contactRoutes from "./routes/contact.routes.js";

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

// Routes
app.use("/", contactRoutes);

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
