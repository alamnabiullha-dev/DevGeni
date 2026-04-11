import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();

        try {
            console.log("Sending form:", form);

            const res = await API.post("/auth/register", form);
            console.log("REGISTER SUCCESS:", res.data);

            alert("Registered successfully");
            navigate("/login");
        } catch (err) {
            console.log("REGISTER ERROR:", err.response?.data || err.message);
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <form onSubmit={submit} className="w-96 p-6 shadow rounded bg-white">
                <h2 className="text-2xl mb-4 font-bold">Register</h2>

                <input
                    className="w-full border p-2 mb-3"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-3"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-3"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <button className="w-full bg-green-600 text-white py-2 rounded">
                    Register
                </button>

                <p className="mt-3 text-sm">
                    Already have account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;