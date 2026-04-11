
import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
    const [projects, setProjects] = useState([]);
    const location = useLocation();

    const fetchProjects = async () => {
        try {
            const res = await API.get("/projects");
            setProjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProjects();

        window.addEventListener("refreshProjects", fetchProjects);

        return () => {
            window.removeEventListener("refreshProjects", fetchProjects);
        };
    }, []);

    return (
        <div className="w-64 bg-[#202123] text-white p-4">

            <h1 className="text-xl font-bold mb-4">DevGeni</h1>

            <div className="space-y-2">
                {projects.map((p) => {
                    const lastMsg =
                        p.messages?.[p.messages.length - 1]?.content;

                    return (
                        <Link
                            key={p._id}
                            to={`/chat/${p._id}`}
                            className={`block p-2 rounded ${location.pathname.includes(p._id)
                                ? "bg-gray-700"
                                : "hover:bg-gray-700"
                                }`}
                        >
                            <div className="font-medium truncate">
                                {p.name}
                            </div>

                            <div className="text-xs text-gray-400 truncate">
                                {lastMsg || "No messages yet"}
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default Sidebar;