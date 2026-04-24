import express from "express";
import driversControllers from "../controller/registerDriverController.js";

const router = express.Router();

router.route("/")
    .post(driversControllers.registrar)

router.route("/verifyCodeEmail")
    .post(driversControllers.verifyCode)

export default router;
