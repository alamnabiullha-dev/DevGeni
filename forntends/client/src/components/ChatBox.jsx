


import { useState } from "react";

const ChatBox = ({ onSend }) => {
    const [prompt, setPrompt] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!prompt.trim()) return;

        if (typeof onSend === "function") {
            onSend(prompt);
        } else {
            console.error("❌ onSend is not a function");
        }

        setPrompt("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex items-center bg-[#40414f] rounded-lg px-3 py-2"
        >
            <input
                type="text"
                value={prompt || ""}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Send a message..."
                className="flex-1 bg-transparent outline-none text-white px-2"
            />
            <button className="bg-[#10a37f] px-4 py-1 rounded">
                Send
            </button>
        </form>
    );
};

export default ChatBox;