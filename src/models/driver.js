import { Schema, model } from "mongoose";

const driversSchema = new Schema({
    name: {type: String},
    lastName: { type: String},
    licenseNumber: {type: String},
    phone: {type: String},
    email: {type: String},
    isActive: {type: Boolean}
},{
    timestamps: true,
    strict: false
});

export default model("Driver", driversSchema)