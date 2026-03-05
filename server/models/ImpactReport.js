import mongoose from "mongoose";

const impactSchema = new mongoose.Schema({
    proposal: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Proposal"
    },

    plasticSaved: Number,
    carbonAvoided: Number,

    projectedROI: Number,

    keyKPIs: [
        {
            name: String,
            target: Number
        }
    ],

    revenueGrowthEstimate: {
        shortTerm: Number,
        midTerm: Number,
        longTerm: Number
    },

    riskAssessment: {
        marketRisk: String,
        competitiveRisk: String,
        operationalRisk: String,
        financialRisk: String
    },

    longTermImpact: {
        brandPresence: String,
        customerLoyalty: String,
        competitivePosition: String,
        marketExpansion: String
    },

    localSourcingImpact: String,
    impactStatement: String,

    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("ImpactReport", impactSchema);