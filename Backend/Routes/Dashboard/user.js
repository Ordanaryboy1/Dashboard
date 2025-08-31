// const express = require('express');
// const router = express.Router();
// const {get, post, deleteUser,  put,} = require('../../Controllers/Dasboard/user')
// const validateSchema = require('../../Controllers/Dasboard/uservalid');


// /**
//  * @swagger
//  * /show:
//  *   get:
//  *     summary: Get all account data
//  *     tags: [Accounts]
//  *     responses:
//  *       200:
//  *         description: Successfully retrieved accounts
//  */


// /**
//  * @swagger
//  * /showdata:
//  *   post:
//  *     summary: Add a new account
//  *     tags: [Accounts]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               acc_id:
//  *                 type: string
//  *               customer_id:
//  *                 type: integer
//  *               acc_num:
//  *                 type: string
//  *               balance:
//  *                 type: number
//  *     responses:
//  *       201:
//  *         description: Account added successfully
//  */


// /**
//  * @swagger
//  * /remove/{acc_id}:
//  *   delete:
//  *     summary: Delete an account by ID
//  *     tags: [Accounts]
//  *     parameters:
//  *       - in: path
//  *         name: acc_id
//  *         required: true
//  *         schema:
//  *           type: string
//  *     responses:
//  *       200:
//  *         description: Account deleted successfully
//  */


// /**
//  * @swagger
//  * /update/{acc_id}:
//  *   patch:
//  *     summary: Partially update an account by ID
//  *     tags: [Accounts]
//  *     parameters:
//  *       - in: path
//  *         name: acc_id
//  *         required: true
//  *         schema:
//  *           type: string
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *     responses:
//  *       200:
//  *         description: Account updated successfully
//  */


// /**
//  * @swagger
//  * /del/{acc_id}:
//  *   put:
//  *     summary: Fully update or replace account by ID
//  *     tags: [Accounts]
//  *     parameters:
//  *       - in: path
//  *         name: acc_id
//  *         required: true
//  *         schema:
//  *           type: string
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *     responses:
//  *       200:
//  *         description: Account replaced successfully
//  */

// router.get('/show', get);
// router.post('/add',validateSchema, post);
// router.delete('/remove/:userid', deleteUser)
// router.put('/del/:userid', put)


// module.exports = router;



const express = require('express');
const router = express.Router();
const userController = require('../../Controllers/Dasboard/user');
const { updateUserStatus } = require("../../Controllers/Dasboard/user");




router.get('/users', userController.getUsers);
router.get('/users/:userid', userController.getUser);
router.post('/users', userController.addUser);
router.put('/users/:userid', userController.updateUser);
router.patch('/users/:userid', userController.patchUser);
router.delete('/users/:userid', userController.deleteUser);
router.put("/:id/status", updateUserStatus);



module.exports = router;
