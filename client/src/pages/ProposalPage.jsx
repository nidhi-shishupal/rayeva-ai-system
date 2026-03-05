import { useState } from "react";
import ProposalForm from "../components/ProposalForm";
import ProposalResult from "../components/ProposalResult";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import API from "../api/axios";

export default function ProposalPage() {
    const [proposal, setProposal] = useState(() => {
        const saved = localStorage.getItem("proposal");
        return saved ? JSON.parse(saved) : null;
    });

    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");

    useEffect(() => {
        if (id) {
            API.get(`/proposal/${id}`).then(res => {
                setProposal(res.data);
            });
        }
    }, [id]);

    return (
        <div className="proposal-container">
            <h1>AI Proposal Generator</h1>
            <ProposalForm onSuccess={(data) => {
                setProposal(data);
                localStorage.setItem("proposal", JSON.stringify(data));
            }} />
            <ProposalResult proposal={proposal} />
        </div>
    );
}