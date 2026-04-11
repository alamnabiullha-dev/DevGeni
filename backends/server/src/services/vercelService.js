const axios = require("axios");

exports.deployToVercel = async (token, name) => {
    const res = await axios.post(
        "https://api.vercel.com/v13/deployments",
        {
            name
        },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return res.data;
};