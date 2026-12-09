const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const employeemodels = require('./model/Employee.js');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/employee')

app.post('/register', (req, res) => {
  employeemodels.create(req.body).then((data) => {
    res.status(201).json(data);
  })
}   
);

app.get('/EmployeeDetails', (req, res) => {
  employeemodels.find().then((data) => {
    res.status(200).json(data);
  })  
}
) 

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  else{
    //check if the user exists in the database
    employeemodels.findOne({ username, password }).then((user) => {
      if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }
      else{
        return res.status(200).json({ message: 'Login successful' });
      }
  }
  ).catch((error) => {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Internal server error' });
  })
}
})

app.listen(3001, () => {
  console.log('Server is running on port 3001');
});