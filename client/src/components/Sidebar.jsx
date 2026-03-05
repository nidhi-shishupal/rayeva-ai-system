import { NavLink } from "react-router-dom";

export default function Sidebar() {
    return (
        <div className="sidebar">
            <h2 className="logo">AI SaaS</h2>

            <NavLink to="/dashboard" className="sidebar-link">
                Dashboard
            </NavLink>

            <NavLink to="/generate" className="sidebar-link">
                Generate Proposal
            </NavLink>

            <NavLink to="/history" className="sidebar-link">
                Proposal History
            </NavLink>

            <NavLink to="/login" className="sidebar-link">
                Login
            </NavLink>

            <NavLink to="/register" className="sidebar-link">
                Register
            </NavLink>

            <button
                className="sidebar-link"
                onClick={() => {
                    localStorage.clear();
                    window.location.href = "/login";
                }}
            >
                Logout
            </button>
        </div>
    );
}