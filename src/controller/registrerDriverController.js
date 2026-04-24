import nodemailer from "nodemailer" 
import crypto from "crypto" 
import jsonwebtoken from "jsonwebtoken" 

import driverModel from "../models/driver.js"

import {config} from "../config.js"

const registrarDriversController = {};

registrarDriversController.registrar = async (req, res) => {
    try {
        const {
            name,
    lastName,
    licenseNumber,
    phone,
    email,
    isActive   
        } = req.body

const existDrivers = await driverModel.findOne({email})
if(existDrivers){
    return res.status(400).json({message: "Driver already exists"})
}

const newDrivers = new driversModel({
    name,
    lastName,
    licenseNumber,
    phone,
    email,
    isActive   
})

await newDrivers.save();

const verificationCode = crypto.randomBytes(3).toString("hex")

const tokenCode = jsonwebtoken.sign(
    {email, verificationCode},
    config.JWT.secret,
    {expiresIn: "15m"}
)

res.cookie("verificationTokenCookie", tokenCode, {maxAge: 15 * 60 * 1000})

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: config.email.user_email,
    }
})

const mailOptions = {
    from: config.email.user_email,
    to: email,
    subject: "Verification code",
    text: "para verificar tu cuenta, utiloza el siguiente codigo: " + verificationCode + " Expira en 15 min"
}

transporter.sendMail(mailOptions, (error, info) => {
    if(error){
        console.log(error)
        return res.status(500).json({message: "Error"})
    }
    res.status(200).json({message: "Email send"})
})

}catch (error) {
    console.error("error" + error)
    return res.status(500).json({message: "Internal server error"})
}
};

registrarDriversController.verifyCode = async (req, res) => {
    try {
            const {verificationCode} = req.body
    
            const token = req.cookies.verificationTokenCookie
    
            const decoced = jsonwebtoken.verify(token, config.JWT.secret)
            const {email, verificationCode: storedCode} = decoced
            
            if(verificationCode !== storedCode){
                return res.status(400).json({message: "Invalid code"})
            }
    
            const drivers = await employeeModel.findOne({email})
            drivers.isVerified = true
            await drivers.save()
    
            res.clearCookie("verificationTokenCookie")
            res.json({message: "Email verified successfully"})
    
        }catch(error){
            console.error("error" + error)
            return res.status(500).json({message: "Internal server error"})
        }
}

export default registrarDriversController;