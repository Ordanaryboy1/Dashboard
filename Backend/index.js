const express = require('express');
require('dotenv').config();
const cors = require('cors');
const bodyParser = require("body-parser");
const app = express();
const port = 7000;


app.use(cors()); 
app.use(express.json());
app.use(bodyParser.json())

const role= require('./Routes/Dashboard/role');
const user = require('./Routes/Dashboard/user');
const assignrole = require("./Routes/Dashboard/assignrole");

const userRoutes = require('./Routes/Dashboard/user');
const userRoute = require("./Routes/Dashboard/user");
const roleRoutes = require("./Routes/Dashboard/role");

app.use('/', userRoutes);
app.use('/', role);
app.use('/', user);
app.use("/assignrole", assignrole);
app.use("/users", userRoute);
app.use("/role", roleRoutes);



app.listen(port, () => {
console.log(`server is running on port ${port}`)
});


