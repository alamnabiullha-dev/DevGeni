const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { deployProject } = require("../controllers/deployController");

router.post("/", auth, deployProject);

module.exports = router;