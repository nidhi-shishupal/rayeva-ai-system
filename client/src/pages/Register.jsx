import { useState } from "react";
import API from "../api/axios";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleRegister = async (e) => {
        e.preventDefault();

        await API.post("http://localhost:5000/api/register", form);

        alert("Registered successfully");
        window.location.href = "/";
    };

    return (
        <div className="container"> 
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <input
                    placeholder="Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                    placeholder="Email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button>Register</button>
            </form>
        </div>
    );
}