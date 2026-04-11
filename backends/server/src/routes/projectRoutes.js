const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const {
    createProject,
    getProjects,
    getProjectById,
    deleteProject,
    addMessage,
} = require("../controllers/projectController");

// 🔥 Create new project
router.post("/", auth, createProject);

// 🔥 Get all user projects
router.get("/", auth, getProjects);

// 🔥 Get single project by ID
router.get("/:id", auth, getProjectById);

// 🔥 Delete project
router.delete("/:id", auth, deleteProject);

// 🔥 Add chat message to project
router.post("/:id/message", auth, addMessage);

module.exports = router;