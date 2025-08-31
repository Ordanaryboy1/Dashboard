const express = require('express');
const app = express.Router();
const {get, post} =  require('../../Controllers/Dasboard/role')
const validateSchema = require('../../Controllers/Dasboard/rolevalid');

const {deleteRole} = require("../../Controllers/Dasboard/role");

app.get('/view', get);
app.post('/add',validateSchema, post);

// app.delete("/role/:id", roleController.deleteRole);

app.delete("/role/:id", deleteRole);

module.exports = app;