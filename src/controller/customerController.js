import customerModel from "../models/customer.js";

const customerController = {}

customerController.getCustomers = async (req, res) => {
    try{
        const customers = await customerModel.find()
        return res.status(200).json(customers)
    } catch (error) {
        console.log("error"+ error)
        return res.status(500).json({message: "Internal server error"})
    }
}


customerController.deleteCustomer = async (req, res) => {
    try {
        const deleteCustomer = await customerModel.findByIdAndDelete(req.params.id)
        if (!deleteCustomer) {
            return res.status(404).json({message: "Customer not found"})
        }

        return res.status(200).json({message: "Customer deleted"})
    } catch (error) {
        console.log("error"+ error)
        return res.status(500).json({message: "Internal server error"})
    }
}

customerController.updateCustomer = async (req, res) => {
    try {
        let{
            name,
            lastname,
            email,
            phone,
            address,
            password,
            isVerified,
            timeOut,
            loginAttempts
        } = req.body

        const updateCustomer = await customerModel.findByIdAndUpdate(req.params.id, {
            name,
            lastname,
            email,
            phone,
            address,
            password,
            isVerified,
            timeOut,
            loginAttempts
        }, {new: true}
    );

        if (!updateCustomer) {
            return res.status(404).json({message: "Customer not found"})
        }

        return res.status(200).json({message: "Customer updated"})

    }catch (error) {
        console.log("error"+ error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default customerController;