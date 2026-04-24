import express from 'express'
import vehiclesController from '../controller/vehiclesController.js'

const router = express.Router();

router.route("/")
    .get(vehiclesController.getVehicles)
    .post(vehiclesController.insertVehicles)

router.route("/:id")
    .put(vehiclesController.updateVehicles)
    .delete(vehiclesController.deleteVehicles)

export default router;