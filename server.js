// Import Modules
require("dotenv").config(); // Load environment variables from .env file
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Create Express App
const app = express();

// Server Port
const PORT = process.env.PORT || 5000;

// Middleware Configuration
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB Atlas Connection Setup
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database successfully connected to MongoDB Atlas!"))
  .catch((err) => console.error("Database connection error:", err));

// Mongoose Schema & Model Setup
const candidateSchema = new mongoose.Schema({
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    career: { type: String, required: true }
}, { timestamps: true });

const Candidate = mongoose.model("Candidate", candidateSchema);

// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Health Check API
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "Server Running",
        project: "PathNova Career Registration API",
        version: "2.0.0"
    });
});
// GET API - Fetch All Candidates From MongoDB
app.get("/candidates", async (req, res) => {
    try {
        const allCandidates = await Candidate.find().sort({ createdAt: -1 }); // Newest first
        res.status(200).json({
            success: true,
            message: "Candidates retrieved successfully.",
            totalCandidates: allCandidates.length,
            data: allCandidates
        });
    } catch (error) {
        console.error("FETCH ERROR:", error);
        res.status(500).json({ success: false, message: "Server error fetching data." });
    }
});
// POST API - Register New Candidate To MongoDB
app.post("/candidates", async (req, res) => {
    const { fullName, email, career } = req.body;

    // Required Field Validation Checklist
    if (!fullName || !fullName.trim() || !email || !email.trim() || !career) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields."
        });
    }

    // Email Layout Structural Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address."
        });
    }

    try {
        // Duplicate Email Control using MongoDB
        const alreadyExists = await Candidate.findOne({ email: email.trim().toLowerCase() });
        if (alreadyExists) {
            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        // Create and Save New Candidate to Atlas
        const newCandidate = new Candidate({
            fullName: fullName.trim(),
            email: email.trim().toLowerCase(),
            career: career
        });

        await newCandidate.save();

        res.status(201).json({
            success: true,
            message: "Candidate registered successfully.",
            data: newCandidate
        });
    } catch (error) {
        console.error("DATABASE SAVE ERROR:", error);
        res.status(500).json({ 
            success: false, 
            message: "Failed to save candidate due to server error." 
        });
    }
});
// DELETE API - Delete Candidate By MongoDB _id
app.delete("/candidates/:id", async (req, res) => {
    const candidateId = req.params.id;

    try {
        if (!mongoose.Types.ObjectId.isValid(candidateId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid candidate ID format."
            });
        }

        const deletedCandidate = await Candidate.findByIdAndDelete(candidateId);

        if (!deletedCandidate) {
            return res.status(404).json({
                success: false,
                message: "Candidate record not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Candidate deleted successfully."
        });
    } catch (error) {
        console.error("DATABASE DELETE ERROR:", error);
        res.status(500).json({ 
            success: false, 
            message: "Failed to delete record due to server error." 
        });
    }
});

// Invalid Route Fallback
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

// Start Server
app.listen(PORT, () => {
    console.log("");
    console.log("==========================================");
    console.log("    PathNova Backend API Started");
    console.log("==========================================");
    console.log(` Server Running : http://localhost:${PORT}`);
    console.log("");
    console.log("==========================================");
});