const Project = require("../models/Project");


exports.createProject = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Project name is required" });
        }

        const project = await Project.create({
            user: req.user,
            name: name.trim(),
            messages: [],
            files: [],
        });

        res.status(201).json(project);
    } catch (error) {
        console.error("Create Project Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find({ user: req.user })
            .sort({ createdAt: -1 });

        res.status(200).json(projects);
    } catch (error) {
        console.error("Get Projects Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.status(200).json(project);
    } catch (error) {
        console.error("Get Project Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        // optional: check ownership
        if (project.user.toString() !== req.user) {
            return res.status(403).json({ message: "Not allowed" });
        }

        await Project.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Project deleted successfully" });
    } catch (error) {
        console.error("Delete Project Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


exports.addMessage = async (req, res) => {
    try {
        const { role, content } = req.body;

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        project.messages.push({ role, content });

        await project.save();

        res.status(200).json(project);
    } catch (error) {
        console.error("Add Message Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};