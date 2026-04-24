import express from "express";
import driversControllers from "../controller/driverController.js";

const router = express.Router();

router.route("/")
    .get(driversControllers.getdriver)

router.route("/:id")
    .delete(driversControllers.deleteDriver)
    .put(driversControllers.updateDriver)

export default router;