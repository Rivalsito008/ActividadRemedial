import express from "express";
import customerControllers from "../controller/customerController.js";

const router = express.Router();

router.route("/")
    .get(customerControllers.getCustomers)

router.route("/:id")
    .delete(customerControllers.deleteCustomer)
    .put(customerControllers.updateCustomer)

export default router;