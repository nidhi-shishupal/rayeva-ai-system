import { useState } from "react";
import API from "../api/axios";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    LineChart,
    Line,
    ResponsiveContainer,
    CartesianGrid
} from "recharts";
import { FaChartLine, FaUsers, FaDollarSign } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ProposalResult({ proposal }) {
    const [impact, setImpact] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    if (!proposal) return null;

    const p = proposal.proposalText;
    const data = impact?.keyKPIs || [];
    const formatTitle = (text) =>
        text.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());

    const formatPercent = (val) => {
        if (typeof val !== "number") return val;

        if (val <= 1) {
            return `${(val * 100).toFixed(0)}%`;
        }

        return `${val}%`;
    };

    const renderValue = (value, key) => {

        if (Array.isArray(value)) {
            return value.map((item, index) => (
                <motion.div
                    key={index}
                    className="kpi-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <div className="kpi-header">
                        <FaChartLine className="kpi-icon" />
                        <strong>{item.name}</strong>
                    </div>

                    <div>
                        Target: {formatPercent(item.target)}
                    </div>
                </motion.div>
            ));
        }

        if (value.shortTerm !== undefined &&
            value.midTerm !== undefined &&
            value.longTerm !== undefined) {

            return (
                <div>
                    <div>
                        <strong>Short Term:</strong> {formatPercent(value.shortTerm)}
                    </div>
                    <div>
                        <strong>Mid Term:</strong> {formatPercent(value.midTerm)}
                    </div>
                    <div>
                        <strong>Long Term:</strong> {formatPercent(value.longTerm)}
                    </div>
                </div>
            );
        }

        if (typeof value === "object" && value !== null) {
            return (
                <div>
                    {Object.entries(value).map(([key, val]) => {

                        return (
                            <div key={key} style={{ marginBottom: "6px" }}>
                                <strong>{formatTitle(key)}:</strong>{" "}
                                {typeof val === "object"
                                    ? renderValue(val)
                                    : typeof val === "number"
                                        ? formatPercent(val)
                                        : val ?? "N/A"}
                            </div>
                        );
                    })}
                </div>
            );
        }

        if (typeof value === "number") {

            if (["plasticSaved", "carbonAvoided"].includes(key)) {
                return `${value} g`;
            }

            return formatPercent(value);
        }

        return value;
    };

    const generateImpact = async () => {
        try {
            setLoading(true);

            const res = await API.post(
                `http://localhost:5000/api/impact-report/${proposal._id}`
            );

            setImpact(res.data.impactReport);
            setLoading(false);
        } catch (err) {
            setError("AI analysis failed. Please retry.");
            setLoading(false);
        }
    };

    const downloadPDF = () => {
        window.open(
            `http://localhost:5000/api/proposal/${proposal._id}/pdf`
        );
    };

    return (
        <div className="fade-in" style={{ marginTop: "30px" }}>
            <motion.div
                className="proposal-header"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >

                <h2>{proposal.companyName}</h2>

            </motion.div>

            <div className="proposal-grid">

                {Object.entries(p)
                    .filter(([key]) =>
                        !["_id", "__v", "createdAt", "updatedAt", "proposalText"].includes(key)
                    )
                    .map(([key, value]) => (

                        <div className="proposal-card" key={key}>
                            <h3>{formatTitle(key)}</h3>
                            <div>{renderValue(value, key)}</div>
                        </div>

                    ))}

            </div>


            {/* PROPOSAL TEXT FULL WIDTH */}

            <div className="proposal-full">

                <div className="proposal-card">

                    <h3>Proposal Text</h3>

                    <div>{renderValue(p)}</div>

                </div>

            </div>

            {
                error && (
                    <div className="error-box">
                        {error}
                    </div>
                )
            }

            {/* IMPACT BUTTON */}
            <button
                onClick={generateImpact}
                style={{
                    marginTop: "25px",
                    width: "100%",
                    background: "#10b981",
                }}
            >
                {loading ? <div className="spinner"></div> : "📊 Generate Impact Report"}
            </button>

            <button
                onClick={downloadPDF}
                style={{
                    marginTop: "15px",
                    width: "100%",
                    background: "#6366f1",
                }}
            >
                📄 Download Proposal PDF
            </button>

            {/* IMPACT RESULT */}
            {
                impact && (
                    <div className="fade-in impact-wrapper" style={{ marginTop: "30px" }}>
                        <h2 style={{ marginBottom: "15px" }}>Impact Analysis</h2>

                        <div className="impact-grid">

                            {Object.entries(impact)
                                .filter(([key]) =>
                                    ![
                                        "keyKPIs",
                                        "revenueGrowthEstimate",
                                        "_id",
                                        "__v",
                                        "proposal",
                                        "createdAt"
                                    ].includes(key)
                                )
                                .map(([key, value]) => (

                                    <motion.div
                                        key={key}
                                        className="impact-card"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <h3>{formatTitle(key)}</h3>

                                        <div className="impact-content">
                                            {renderValue(value, key)}
                                        </div>

                                    </motion.div>

                                ))}

                        </div>

                        {/* KPI CHART */}
                        {impact?.keyKPIs?.length > 0 && (
                            <div className="impact-card" style={{ marginTop: "30px" }}>
                                <h3 style={{ marginBottom: "15px" }}>KPI Visualization</h3>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={300}>
                                        <BarChart
                                            data={data}>
                                            <XAxis dataKey="name" stroke="#FFFFFF" />
                                            <YAxis stroke="#FFFFFF" />
                                            <Tooltip />
                                            <Bar dataKey="target" fill="#10b981" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        )}

                        {/* Revenue Growth Chart */}
                        {impact.revenueGrowthEstimate && (
                            <div className="impact-card" style={{ marginTop: "40px" }}>
                                <h3 style={{ marginBottom: "15px" }}>Revenue Growth Projection</h3>

                                <div style={{ width: "100%", height: 300 }}>
                                    <ResponsiveContainer>
                                        <LineChart
                                            data={[
                                                { name: "Short Term", value: impact.revenueGrowthEstimate.shortTerm },
                                                { name: "Mid Term", value: impact.revenueGrowthEstimate.midTerm },
                                                { name: "Long Term", value: impact.revenueGrowthEstimate.longTerm }
                                            ]}
                                        >
                                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                            <XAxis dataKey="name" stroke="#FFFFFF" />
                                            <YAxis stroke="#FFFFFF" />
                                            <Tooltip />
                                            <Line
                                                type="monotone"
                                                dataKey="value"
                                                stroke="#6366f1"
                                                strokeWidth={3}
                                                dot={{ r: 6 }}
                                                isAnimationActive={true}
                                                animationDuration={1500}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        )}

                    </div>
                )
            }
        </div >
    );
}