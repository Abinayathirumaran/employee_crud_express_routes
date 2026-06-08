const express = require("express");
const route = express.Router();

const employeeController = require("../controllers/employee.controller");

//routes

route.get("/", employeeController.getEmployee);
route.post("/create", employeeController.createEmployee);
route.put("/:id", employeeController.updateEmployee);
route.delete("/:id", employeeController.deleteEmployee);


module.exports = route;