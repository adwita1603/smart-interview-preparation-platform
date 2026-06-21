const express = require("express");
const router = express.Router();
const Problem = require("../models/Problem");

// Get all problems
router.get("/", async (req, res) => {
    const filter = {};

    if (req.query.topic) {
        filter.topic = req.query.topic;
    }

    if (req.query.difficulty) {
        filter.difficulty = req.query.difficulty;
    }

    const problems = await Problem.find(filter);

    res.json(problems);
});

// Add problem
router.post("/", async (req, res) => {
    const problem = await Problem.create(req.body);

    res.json(problem);
});

// Update problem
router.put("/:id", async (req, res) => {
    const updated = await Problem.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            returnDocument: "after"
        }
    );

    res.json(updated);
});

// Delete problem
router.delete("/:id", async (req, res) => {
    await Problem.findByIdAndDelete(req.params.id);

    res.json({
        message: "Deleted"
    });
});

// Progress tracking
router.get("/progress/stats", async (req, res) => {
    const total = await Problem.countDocuments();

    const solved = await Problem.countDocuments({
        solved: true
    });

    const progress =
        total === 0
            ? 0
            : ((solved / total) * 100).toFixed(2);

    res.json({
        total,
        solved,
        progress
    });
});

module.exports = router;