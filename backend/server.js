const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const problemRoutes = require("./routes/problemRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://127.0.0.1:27017/interviewprep"
)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.use("/problems", problemRoutes);

app.listen(5000, () => {
    console.log("Server Started");
});