

import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import ChatBox from "../components/ChatBox";

const ChatPage = () => {
    const { id } = useParams();

    const [messages, setMessages] = useState([]);
    const bottomRef = useRef(null);

    // ✅ LOAD OLD MESSAGES
    useEffect(() => {
        const loadMessages = async () => {
            try {
                const res = await API.get(`/projects/${id}`);
                setMessages(res.data.messages || []);
            } catch (err) {
                console.error(err);
            }
        };

        loadMessages();
    }, [id]);

    const sendPrompt = async (prompt) => {
        if (!prompt) return;

        const userMsg = { role: "user", content: prompt };

        setMessages((prev) => [...prev, userMsg]);

        try {
            // ✅ SAVE USER MESSAGE
            await API.post(`/projects/${id}/message`, userMsg);

            const res = await API.post("/ai/generate", {
                projectId: id,
                prompt,
            });

            const aiMsg = {
                role: "ai",
                content: res?.data?.result || "No response",
            };

            setMessages((prev) => [...prev, aiMsg]);

            // ✅ SAVE AI MESSAGE
            await API.post(`/projects/${id}/message`, aiMsg);

            // 🔥 REFRESH SIDEBAR
            window.dispatchEvent(new Event("refreshProjects"));

        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="flex h-screen bg-[#343541] text-white">

            <div className="flex flex-col flex-1">

                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {messages.length > 0 ? (
                        messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex ${msg.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`px-4 py-3 rounded-lg max-w-2xl ${msg.role === "user"
                                        ? "bg-[#10a37f]"
                                        : "bg-[#444654]"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400 text-center">
                            Start a conversation...
                        </p>
                    )}

                    <div ref={bottomRef} />
                </div>

                <div className="border-t border-gray-600 p-4">
                    <ChatBox onSend={sendPrompt} />
                </div>

            </div>
        </div>
    );
};

export default ChatPage;