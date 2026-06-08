const employeeModel = require("../models/employee.model");

// Method GET

const getEmployee = (req, res) => {

    if (employeeModel.length === 0) {
        res.json({ message: "No employee data" })
    }
    res.json(employeeModel);
}

//Method POST
const createEmployee = (req, res) => {

    const { name, age, domain, salary } = req.body;

    //validation
    if (!name || name.trim() === "") {
        res.json({ message: "Employee name is required" })
    }
    if (!age || age === "") {
        res.json({ message: "Employee age is required" })
    }
    if (!domain || domain.trim() === "") {
        res.json({ message: "Employee domain is required" })
    }
    if (!salary || salary.trim() === "") {
        res.json({ message: "Employee salary is required" })
    }

    const newEmployee = {
        id: Date.now().toString(),
        name,
        age,
        domain,
        salary
    }
    employeeModel.push(newEmployee);
}

//Method PUT

const updateEmployee = (req, res) => {
    const id = req.params.id
    const { name, age, domain, salary } = req.body;

    const searchEmployeeById = employeeModel.find(data => data.id === id);

    if (!searchEmployeeById) {
        res.json({ message: "No employee record found" });
    }

    searchEmployeeById.name = name || searchEmployeeById.name;
    searchEmployeeById.age = age || searchEmployeeById.age;
    searchEmployeeById.domain = domain || searchEmployeeById.domain;
    searchEmployeeById.salary = salary || searchEmployeeById.salary

    res.json({ message: "Employee profile has been updated" })

}


// Method DELETE
const deleteEmployee = (req, res) => {
    const id = req.params.id
    const findEmployeeIndex = employeeModel.findIndex(data => data.id === id);

    if (findEmployeeIndex === -1) {
        res.json({ message: "No employee record found" })
    }

    employeeModel.splice(findEmployeeIndex, 1)
    res.json({ message: "Employee data has been deleted" })
}

module.exports = { getEmployee, createEmployee, updateEmployee, deleteEmployee }