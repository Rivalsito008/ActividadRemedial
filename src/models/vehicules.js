import { Schema, model } from "mongoose";

const vehiculesSchema = new Schema({
    plate: {type: String},
    model: {type: String},
    capacity: {type: String},
    status: {type: Boolean},
    driverld: {type: mongoose.Schema.Types.ObjectId, ref: "Drivers"},
},{
    timestamps: true,
    strict: false
});

export default model("Vehicules", vehiculesSchema)