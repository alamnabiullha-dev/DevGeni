const axios = require("axios");

exports.createGithubRepo = async (token, repoName) => {
    const res = await axios.post(
        "https://api.github.com/user/repos",
        { name: repoName, private: false },
        {
            headers: {
                Authorization: `token ${token}`,
                Accept: "application/vnd.github+json"
            }
        }
    );
    return res.data;
};