import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    level: {
        type: String,
        enum: ["beginner", "intermediate", "FAANG"],
        default: "beginner"
    }
}, { timestamps: true })

export default mongoose.model("User", UserSchema)