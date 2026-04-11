const { generateCode } = require("../services/aiService");
const Message = require("../models/Message");

exports.generateApp = async (req, res) => {
    try {
        const { projectId, prompt } = req.body;

        await Message.create({
            project: projectId,
            role: "user",
            content: prompt
        });

        const result = await generateCode(prompt);

        await Message.create({
            project: projectId,
            role: "assistant",
            content: result
        });

        res.json({ result });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};