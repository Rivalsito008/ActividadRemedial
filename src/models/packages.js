import mongoose, {Schema, model} from "mongoose";

const packagesSchema = new Schema({
    trackingNumber:{type: Number},
    weight:{type: String},
    description:{type: String},
    status:{type: Boolean},
    senderId:{type: mongoose.Schema.Types.ObjectId,ref: "Drivers"},
    receiverId:{type: mongoose.Schema.Types.ObjectId, ref: "Customers"},
    status:{type:Number}
})

export default model("Packages", packagesSchema)