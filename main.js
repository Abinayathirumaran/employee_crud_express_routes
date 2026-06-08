const express = require("express");
const app = express();
const employeeRouter = require("./routes/employee.route");

app.use(express.json())

//baseUrl
app.use("/employees",employeeRouter);

let port = 3000;

app.listen(port, () => {
    console.log(`Server is running on ${port}`)
});


