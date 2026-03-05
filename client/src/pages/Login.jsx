import { useState } from "react";
import API from "../api/axios";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await API.post("http://localhost:5000/api/login", {
            email,
            password
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        window.location.href = "/dashboard";
    };

    return (
        <div className="container">
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <input
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button>Login</button>
            </form>
            <p style={{ marginTop: "10px" }}>
                Don't have an account? <a href="/register">Register</a>
            </p>
        </div>
    );
}