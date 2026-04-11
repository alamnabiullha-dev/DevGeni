import { useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const { login } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();

        try {
            const res = await API.post("/auth/login", form);

            // ✅ SAVE TOKEN (VERY IMPORTANT)
            localStorage.setItem("token", res.data.token);

            // ✅ Optional (if using context)
            login(res.data.user, res.data.token);

            // ✅ Redirect
            navigate("/dashboard");

        } catch (error) {
            console.error("Login Error:", error);
            alert("Login failed");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-slate-100 px-4">
            <form
                onSubmit={submit}
                className="w-full max-w-md p-8 shadow-xl rounded-2xl bg-white"
            >
                <h2 className="text-3xl mb-6 font-bold text-center text-slate-800">
                    Login
                </h2>

                <input
                    className="w-full border border-slate-300 p-3 mb-4 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    className="w-full border border-slate-300 p-3 mb-4 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition">
                    Login
                </button>

                <p className="mt-4 text-sm text-center text-slate-600">
                    No account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login; 