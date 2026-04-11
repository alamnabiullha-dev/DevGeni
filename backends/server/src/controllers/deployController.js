const User = require("../models/User");
const Project = require("../models/Project");
const { deployToVercel } = require("../services/vercelService");

exports.deployProject = async (req, res) => {
    try {
        const { projectId } = req.body;
        const user = await User.findById(req.user);
        const project = await Project.findById(projectId);

        if (!user.vercelToken) {
            return res.status(400).json({ message: "Vercel token missing" });
        }

        const deployment = await deployToVercel(user.vercelToken, project.name);

        project.deployUrl = deployment.url ? `https://${deployment.url}` : "";
        await project.save();

        res.json({ message: "Deployment started", deployUrl: project.deployUrl });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};