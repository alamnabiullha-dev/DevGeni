const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: String,
        email: { type: String, unique: true },
        password: String,
        githubUsername: String,
        githubToken: String,
        vercelToken: String,
        mongoUri: String
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);