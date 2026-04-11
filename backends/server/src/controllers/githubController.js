const User = require("../models/User");
const Project = require("../models/Project");
const { createGithubRepo } = require("../services/githubService");


exports.pushToGithub = async (req, res) => {
    try {
        const { projectId } = req.body;


        const user = await User.findById(req.user);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }


        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }


        if (!user.githubToken) {
            return res.status(400).json({
                message: "GitHub token missing. Please add it in settings.",
            });
        }


        const repo = await createGithubRepo(
            user.githubToken,
            project.name
        );


        project.githubRepoUrl = repo.html_url;
        await project.save();

        return res.status(200).json({
            message: "✅ GitHub repo created successfully",
            repoUrl: repo.html_url,
        });
    } catch (error) {
        console.error("GitHub Controller Error:", error.message);

        return res.status(500).json({
            message: "GitHub push failed",
            error: error.message,
        });
    }
};