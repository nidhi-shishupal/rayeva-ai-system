import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    companyName: String,
    industry: String,
    problem: String,
    budget: String,
    timeline: String,
    proposalText: Object,
    status: {
        type: String,
        enum: ["draft", "completed"],
        default: "completed"
    }
}, { timestamps: true });

export default mongoose.model("Proposal", proposalSchema);