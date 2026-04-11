import Navbar from "./Navbar";

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-[#343541]">
            <Navbar />
            <div className="flex-1">{children}</div>
        </div>
    );
};

export default Layout;