import express from "express";
import customersControllers from "../controller/registerCustomerController.js";

const router = express.Router();

router.route("/")
    .post(customersControllers.registrer)

router.route("/verifyCodeEmail")
    .post(customersControllers.verifyCode)

export default router;
