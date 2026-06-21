const mongoose = require("mongoose");

const ProblemSchema = new mongoose.Schema({
    title: String,
    topic: String,
    difficulty: String,
    solved: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("Problem", ProblemSchema);