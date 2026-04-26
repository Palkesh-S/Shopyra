import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [ true, 'Username is required']
    },
    email: {
        type: String,
        required : [ true, 'A valid email is required'],
        unique: [ true, 'Given email is alrready registered with another user']
    },
    password:{
        type: String,
        required: [ true, "Password is required"],
    }

}, { timestamps : true})

const userModel = mongoose.model('User', userSchema)

export default userModel