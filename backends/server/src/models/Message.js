const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
    {
        project: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
        role: String,
        content: String
    },
    { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);