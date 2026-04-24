import nodemailer from "nodemailer" 
import crypto from "crypto" 
import jsonwebtoken from "jsonwebtoken" 
import bcryptjs from "bcryptjs"

import customerModel from "../models/customer.js"

import {config} from "../config.js"

const registrerCustomersController = {};

registrerCustomersController.registrer = async (req, res) => {
     try {
        const {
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

        const existCustomer = await customerModel.findOne({email})
        if(existCustomer){
            return res.status(400).json({message: "Customer already exists"})
        }

        const passwordHash = await bcryptjs.hash(password, 10)

        const newCustomer = new customerModel({
            name,
            lastname,
            email,
            phone,
            address,
            password: passwordHash,
            isVerified,
            timeOut,
            loginAttempts
        })

        await newCustomer.save();

        const verificationCode = crypto.randomBytes(3).toString("hex")

        const tokenCode = jsonwebtoken.sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn: "10m"}
        );

        res.cookie("verificationTokenCookie", tokenCode, {maxAge: 15 * 60 * 1000})

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "verificacion de cuenta del cliente",
            text: "Para verificar tu cuenta, utiliza el siguiente codigo: " + verificationCode + " este expirara en 10 minutos"
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("error" + error)
                return res.status(500).json({message: "Error"})
            } 
            res.status(200).json({message: "Email send"})
        })
 
    } catch (error) {
        console.error("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

registrerCustomersController.verifyCode = async (req, res) =>{
    try {
        const {verificationCode} = req.body

        const token = req.cookies.verificationTokenCookie

        const decoced = jsonwebtoken.verify(token, config.JWT.secret)
        const {email, verificationCode: storedCode} = decoced
        
        if(verificationCode !== storedCode){
            return res.status(400).json({message: "Invalid code"})
        }

        const customer = await customerModel.findOne({email})
        customer.isVerified = true
        await customer.save()

        res.clearCookie("verificationTokenCookie")
        res.json({message: "Email verified successfully"})

    }catch(error){
        console.error("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default registrerCustomersController;