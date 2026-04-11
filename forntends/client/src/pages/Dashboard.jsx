


import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [projects, setProjects] = useState([]);
    const [name, setName] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await API.get("/projects");

            if (Array.isArray(res.data)) {
                setProjects(res.data);
            } else if (res.data.projects) {
                setProjects(res.data.projects);
            } else {
                setProjects([]);
            }
        } catch (err) {
            console.error("Fetch error:", err);
            setProjects([]);
        }
    };

    const createProject = async () => {
        try {
            if (!name.trim()) return;

            await API.post("/projects", { name });
            setName("");
            fetchProjects();
        } catch (err) {
            console.error("Create error:", err);
        }
    };

    // 🔥 DELETE FUNCTION
    const deleteProject = async (id) => {
        const confirmDelete = window.confirm("Delete this project?");
        if (!confirmDelete) return;

        try {
            await API.delete(`/projects/${id}`);

            setProjects((prev) => prev.filter((p) => p._id !== id));

            // Optional: redirect after delete
            navigate("/dashboard");
        } catch (err) {
            console.error("Delete error:", err);
            alert("Delete failed");
        }
    };

    return (
        <div className="flex h-screen bg-[#343541] text-white">

            {/* Sidebar */}
            <div className="w-64 bg-[#202123] p-4 flex flex-col">
                <h1 className="text-xl font-bold mb-4">DevGeni</h1>

                {/* Create Project */}
                <div className="flex gap-2 mb-4">
                    <input
                        className="flex-1 p-2 rounded text-black text-sm"
                        placeholder="New project"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button
                        onClick={createProject}
                        className="bg-green-600 px-3 rounded"
                    >
                        +
                    </button>
                </div>

                {/* Project List */}
                <div className="flex-1 overflow-y-auto space-y-1">
                    {projects.length > 0 ? (
                        projects.map((p) => (
                            <div
                                key={p._id}
                                className="flex items-center justify-between px-3 py-2 rounded hover:bg-gray-700 group"
                            >
                                {/* Project Name */}
                                <Link
                                    to={`/chat/${p._id}`}
                                    className="flex-1 text-sm truncate"
                                >
                                    {p.name || "Untitled"}
                                </Link>

                                {/* Delete Button */}
                                <button
                                    onClick={() => deleteProject(p._id)}
                                    className="text-red-400 opacity-0 group-hover:opacity-100 ml-2"
                                >
                                    🗑
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400 text-sm">
                            No projects found
                        </p>
                    )}
                </div>
            </div>

            {/* Right Side */}
            <div className="flex-1 flex items-center justify-center">
                <h2 className="text-gray-400 text-lg">
                    Select or create a project
                </h2>
            </div>
        </div>
    );
};

export default Dashboard;