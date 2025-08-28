import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true, },
    password: {
        type: String,
        required: true,
        minilength: 6,
    },
    gender:{
        type: String,
        required: true,
        enum:["male","female"]
    },
    profilePic:{
        type: String,
        default: "",
    }
    //created at and updated at timestamps will be added automatically => Member since <createdAt>
 }, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;