// const express = require("express") when type is commonjs
import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Middleware to parse json bodies

app.use((req, res, next) => {
	console.log(`Req method is ${req.method} & Req url is ${req.url}`);
	next();
});

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
	app.listen(port, () => {
		console.log("Server on port http://localhost:5000/");
	});
});
