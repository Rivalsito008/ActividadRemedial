import express from "express";
import packagesController from '../controller/packagesController.js'

const router = express.Router();

router.route("/")
    .get(packagesController.getpackages)
    .post(packagesController.insertpackages)

router.route("/:id")
    .put(packagesController.updatepackages)
    .delete(packagesController.deletepackages)

export default router;