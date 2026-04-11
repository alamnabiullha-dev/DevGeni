const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { generateApp } = require("../controllers/aiController");

router.post("/generate", auth, generateApp);

module.exports = router;