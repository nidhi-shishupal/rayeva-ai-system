import { useEffect, useState } from "react";
import API from "../api/axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ProposalHistory() {
    const [proposals, setProposals] = useState([]);

    useEffect(() => {
        API
            .get("/proposal")
            .then((res) => setProposals(res.data))
            .catch((err) => console.error(err));
    }, []);

    const deleteProposal = async (id) => {

        await API.delete(`/proposal/${id}`);

        setProposals(
            proposals.filter((p) => p._id !== id)
        );

    };

    const navigate = useNavigate();

    return (
        <div>
            <h1>Proposal History</h1>

            <div className="proposal-grid">

                {proposals.map((proposal) => (
                    <motion.div
                        key={proposal._id}
                        className="history-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        whileHover={{ scale: 1.03 }}
                    >
                        <h3>{proposal.companyName}</h3>
                        <p>{proposal.industry}</p>
                        <p>Status: {proposal.status}</p>
                        <p>
                            Created: {new Date(proposal.createdAt).toLocaleDateString()}
                        </p>
                        <button
                            onClick={() => deleteProposal(proposal._id)}
                            style={{ marginTop: "10px" }}
                        >
                            Delete
                        </button>
                        <button
                            style={{ marginLeft: "10px" }}
                            onClick={() => navigate(`/generate?id=${proposal._id}`)}
                        >
                            Edit
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}