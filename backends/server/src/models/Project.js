
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        name: String,

        // 🔥 ADD THIS (CHAT HISTORY)
        messages: [
            {
                role: String,
                content: String,
            },
        ],

        files: { type: Array, default: [] },
        githubRepoUrl: String,
        deployUrl: String
    },
    { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);