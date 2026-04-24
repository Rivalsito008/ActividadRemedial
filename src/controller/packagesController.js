const PackagesController = {};

import packageModels from "../models/packages.js"

PackagesController.getpackages = async ( req, res) => {
    const packages= await packageModels.find();
    res.json(packages)
}

PackagesController.insertpackages = async (req, res) => {
    const {trackingNumber, weight, dimensions, description, senderId, receiverId, status} = req.body;
    const newPackages= new packageModels({
        trackingNumber,
        weight,
        dimensions,
        description,
        senderId,
        receiverId,
        status,
    });

    await newPackages.save();

    res.json({message: "packages saved"})
}

PackagesController.deletepackages= async (req, res) => {
    await packageModels.findByIdAndDelete(req.params.id);
    res.json({message: "packages deleted"});
}

PackagesController.updatepackages = async (req, res) => {
    const {trackingNumber, weight, dimensions, description, senderId, receiverId, status} = req.body;
    await packageModels.findByIdAndUpdate(req.params.id,{
        trackingNumber,
        weight,
        dimensions,
        description,
        senderId,
        receiverId,
        status,
    },{
        new: true
    });

    res.json({message: "packages Update"})
}

export default PackagesController;