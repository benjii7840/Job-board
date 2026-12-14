import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        trim: true
    },
    topic: {
        type: String,
        required: true,
        },
    level: {
        type: String,
        enum: ["beginner", "intermediate", "FAANG"],
        required: "beginner"
    }
}, { timestamps: true })

export default mongoose.model("Question", QuestionSchema)