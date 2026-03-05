import { useEffect, useState } from "react";
import API from "../api/axios";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

export default function ImpactDashboard() {

    const [data, setData] = useState([]);
    const [statement, setStatement] = useState("");

    useEffect(() => {

        const fetchImpact = async () => {

            const res = await API.get("/impact/reports");

            const reports = res.data;

            if (reports.length > 0) {

                const latest = reports[0];

                setStatement(latest.impactStatement);

                setData([
                    {
                        name: "Plastic Saved",
                        value: latest.plasticSaved
                    },
                    {
                        name: "Carbon Avoided",
                        value: latest.carbonAvoided
                    }
                ]);

            }

        };

        fetchImpact();

    }, []);

    return (

        <div style={{ padding: "40px" }}>

            <h2>Environmental Impact Report</h2>

            <ResponsiveContainer width="100%" height={300}>

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="value" />

                </BarChart>

            </ResponsiveContainer>

            <div style={{ marginTop: "20px" }}>

                <h3>Sustainability Impact</h3>

                <p>{statement}</p>

            </div>

        </div>

    );

}