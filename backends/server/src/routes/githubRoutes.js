const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { pushToGithub } = require("../controllers/githubController");

// 🚀 Push project to GitHub
router.post("/push", auth, pushToGithub);

module.exports = router;