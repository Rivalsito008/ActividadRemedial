import driverModel from "../models/driver.js";

const driverController = {}


driverController.getdriver = async (req, res) => {
    try {
        const driver = await driverModel.find()
        return res.status(200).json(driver)
    } catch (error) {
        console.log("error"+ error)
        return res.status(500).json({message: "Internal server error"})
    }
}

driverController.deleteDriver = async (req, res) => {
    try {
        const deleteDrivers = await driverModel.findByIdAndDelete(req.params.id)
        if (!deleteDrivers) {
            return res.status(404).json({message: "driver not found"})
        }

        return res.status(200).json({message: "driver deleted"})
    } catch (error) {
        console.log("error"+ error)
        return res.status(500).json({message: "Internal server error"})
    }
}


driverController.updateDriver = async (req, res) => {
    try {
        let{
            name,
            lastName,
            licenseNumber,
            phone,
            email,
            isActive   
        } = req.body


        const updateDriver = await driverModel.findByIdAndUpdate(req.params.id, {
            name,
            lastName,
            licenseNumber,
            phone,
            email,
            isActive   
        }, {new: true}
    );

        if (!updateDriver) {
            return res.status(404).json({message: "driver not found"})
        }

        return res.status(200).json({message: "driver updated"})

    }catch (error) {
        console.log("error"+ error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default driverController;