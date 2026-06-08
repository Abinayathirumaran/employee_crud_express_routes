# Employee Management REST API

## Overview

* Employee Management REST API built using Node.js and Express.js.
* Implements CRUD (Create, Read, Update, Delete) operations.
* Uses an in-memory JavaScript array as the data store.
* API endpoints were tested using Postman.

## Features

* Get all employee records.
* Create a new employee.
* Update employee details.
* Delete employee records.
* Input validation for employee data.
* RESTful API architecture.

## Technologies Used

* Node.js
* Express.js
* JavaScript
* Postman

## Project Structure

```text
employee-management-api/
│
├── controllers/
│   └── employee.controller.js
│
├── models/
│   └── employee.model.js
│
├── routes/
│   └── employee.route.js
│
├── main.js
├── package.json
└── README.md
```

## Base URL

```text
http://localhost:3000/employees
```

## API Endpoints

### 1. Get All Employees

* Method: GET
* Endpoint:

```text
/employees
```

### 2. Create Employee

* Method: POST
* Endpoint:

```text
/employees/create
```

#### Request Body

```json
{
  "name": "John",
  "age": 25,
  "domain": "Frontend Developer",
  "salary": "50000"
}
```

### 3. Update Employee

* Method: PUT
* Endpoint:

```text
/employees/:id
```

#### Request Body

```json
{
  "name": "John Updated",
  "salary": "60000"
}
```

### 4. Delete Employee

* Method: DELETE
* Endpoint:

```text
/employees/:id
```

## Testing

* All API endpoints were tested using Postman.
* Successfully tested:

  * GET requests
  * POST requests
  * PUT requests
  * DELETE requests

## Learning Outcomes

* Understanding Express.js routing.
* Building REST APIs.
* Working with req.body and req.params.
* Implementing CRUD operations.
* Applying input validation.
* Organizing code using MVC architecture.
* Testing APIs using Postman.

## Future Enhancements

* Integrate MongoDB database.
* Add unique employee validation.
* Implement search and filtering functionality.
* Add authentication and authorization.
* Improve error handling and status codes.

## Author

* Abinaya T
* Aspiring MERN Stack Developer
* Passionate about building scalable and modern web applications.
