

import { useState } from "react";

const Settings = () => {
    const [githubUsername, setGithubUsername] = useState("");
    const [githubToken, setGithubToken] = useState("");
    const [mongoUri, setMongoUri] = useState("");

    const saveSettings = () => {
        localStorage.setItem("githubUsername", githubUsername);
        localStorage.setItem("githubToken", githubToken);
        localStorage.setItem("mongoUri", mongoUri);
        alert("Saved successfully ✅");
    };

    return (
        <div className="min-h-screen bg-[#343541] text-white p-6">
            <h1 className="text-2xl font-bold mb-6">⚙️ Settings</h1>

            <div className="max-w-lg space-y-4">
                <input
                    className="w-full p-2 rounded text-black"
                    placeholder="GitHub Username"
                    value={githubUsername}
                    onChange={(e) => setGithubUsername(e.target.value)}
                />

                <input
                    className="w-full p-2 rounded text-black"
                    placeholder="GitHub Token"
                    value={githubToken}
                    onChange={(e) => setGithubToken(e.target.value)}
                />

                <input
                    className="w-full p-2 rounded text-black"
                    placeholder="MongoDB URI"
                    value={mongoUri}
                    onChange={(e) => setMongoUri(e.target.value)}
                />

                <button
                    onClick={saveSettings}
                    className="bg-green-600 px-4 py-2 rounded"
                >
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default Settings; 