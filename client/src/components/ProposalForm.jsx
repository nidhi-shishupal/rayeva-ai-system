import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function ProposalForm({ onSuccess }) {
    const [formData, setFormData] = useState({
        companyName: "",
        industry: "",
        problem: "",
        budget: "",
        timeline: ""
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const userId = localStorage.getItem("userId");

            const res = await API.post("/proposal", {
                ...formData,
                userId
            });

            onSuccess(res.data.proposal);
            setTimeout(() => {
                navigate("/dashboard");
            }, 300);

        } catch (error) {
            alert("Error generating proposal");
        }

        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="companyName" placeholder="Company Name" onChange={handleChange} required />
            <input name="industry" placeholder="Industry" onChange={handleChange} required />
            <textarea name="problem" placeholder="Problem" onChange={handleChange} required />
            <input name="budget" placeholder="Budget" onChange={handleChange} required />
            <input name="timeline" placeholder="Timeline" onChange={handleChange} required />

            <button type="submit">
                {loading ? "Generating..." : "Generate Proposal"}
            </button>
        </form>
    );
}