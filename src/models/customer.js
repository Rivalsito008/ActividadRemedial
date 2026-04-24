import { Schema, model } from "mongoose";

const customerSchema = new Schema({
    name: {type: String},
    lastName: { type: String},
    email: {type: String},
    phone: {type: String},
    address: {type: String},
    password: {type: String},
    isVerified: {type: Boolean,},
    timeOut: {type: Date},
    loginAttempts: {type: Number,},
},{
    timestamps: true,
    strict: false
});

export default model("Customer", customerSchema)