import { useEffect, useState } from "react";
import CountUp from "react-countup";
import API from "../api/axios";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie
} from "recharts";
import { CartesianGrid } from "recharts";

export default function Dashboard() {
    const [proposals, setProposals] = useState([]);

    useEffect(() => {
        fetchProposals();
    }, []);

    const fetchProposals = async () => {
        try {
            const res = await API.get("/proposal");
            setProposals((res.data || []).reverse());
        } catch (err) {
            console.error("Failed to load proposals");
        }
    };

    const totalProposals = proposals.length;

    const chartData = proposals.slice(0, 5).map(p => ({
        name: p.companyName,
        value: Number(p.budget.replace(/[^0-9]/g, ""))
    }));

    const industryData = Object.values(
        proposals.reduce((acc, p) => {
            if (!acc[p.industry]) {
                acc[p.industry] = { name: p.industry, value: 0 };
            }
            acc[p.industry].value += 1;
            return acc;
        }, {})
    );

    const budgetData = proposals.map(p => ({
        name: p.companyName,
        budget: Number(p.budget.replace(/[^0-9]/g, ""))
    }));

    const [stats, setStats] = useState(null);

    useEffect(() => {
        API.get("/dashboard/stats").then(res => {
            setStats(res.data);
        });
    }, []);

    return (
        <div>

            <h1>Dashboard Overview</h1>

            {/* KPI CARDS */}
            <div className="metrics-grid">

                <div className="metric-card">
                    <h3>Total Proposals</h3>
                    <CountUp end={totalProposals} duration={2} />
                </div>

                <div className="metric-card">
                    <h3>Latest Company</h3>
                    <p>{proposals[0]?.companyName || "N/A"}</p>
                </div>

                <div className="metric-card">
                    <h3>Total Industries</h3>
                    <p>{new Set(proposals.map(p => p.industry)).size}</p>
                </div>

                <div className="metric-card">
                    <h3>Latest Budget</h3>
                    <p>{proposals[0]?.budget || "N/A"}</p>
                </div>

            </div>

            {/* SYSTEM STATS */}
            <div className="dashboard-grid">

                <div className="metric-card">
                    <h3>Total Budget</h3>
                    <p>${stats?.totalBudget}</p>
                </div>

                <div className="metric-card">
                    <h3>Carbon Saved</h3>
                    <p>{stats?.totalCarbonSaved} g</p>
                </div>

            </div>

            {/* LOWER DASHBOARD SECTION */}
            <div className="dashboard-lower">

                <div className="dashboard-chart">

                    <h2>Proposal Activity</h2>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
                                <XAxis dataKey="name" stroke="#ffffff" />
                                <YAxis stroke="#ffffff" />
                                <Tooltip />
                                <Bar dataKey="value" fill="#EC4186" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <h2 style={{ marginTop: "30px" }}>Industry Distribution</h2>

                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={industryData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={80}
                                label
                                fill="#EC4186"
                            />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>

                    <h2 style={{ marginTop: "30px" }}>Budget Comparison</h2>

                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={budgetData}>
                            <XAxis dataKey="name" stroke="#ffffff" />
                            <YAxis stroke="#ffffff" />
                            <Tooltip />
                            <Bar dataKey="budget" fill="#6366f1" />
                        </BarChart>
                    </ResponsiveContainer>

                </div>


                <div className="dashboard-activity">

                    <h2>Recent Activity</h2>

                    {proposals.slice(0, 5).map(p => (
                        <div key={p._id} className="activity-item">
                            <strong>{p.companyName}</strong> proposal generated
                            <div className="activity-date">
                                {new Date(p.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    ))}

                </div>

            </div>

        </div >
    );
}