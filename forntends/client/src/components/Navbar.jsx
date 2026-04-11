import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="w-full bg-[#202123] text-white px-4 py-3 flex justify-between items-center border-b border-gray-700">

            {/* Logo */}
            <div className="font-bold text-lg">
                DevGeni 🚀
            </div>

            {/* Links */}
            <div className="flex gap-6 items-center text-sm">

                <Link to="/dashboard" className="hover:text-green-400">
                    Dashboard
                </Link>

                <Link to="/settings" className="hover:text-green-400">
                    Settings
                </Link>

                <button
                    onClick={logout}
                    className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
                >
                    Logout
                </button>

            </div>
        </div>
    );
};

export default Navbar;