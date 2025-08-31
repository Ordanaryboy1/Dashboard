// const connection = require('../../Model/db');

// const get= (req, res) => {
//     let query = 'SELECT * FROM user';
//     connection.query(query, function(error, result){
//         if(error){
//             console.log("Error..", error.sqlMessage);
//         }
//         else{
//             res.send(result);
//         }
//     })
// };


// const post = (req, res) => {
//     const data = req.body;
//     const query = 'INSERT INTO user SET ?';
//     connection.query(query, data, function(error, result){
//         if(error){
//             console.log("Error..", error.sqlMessage);
//         }
//         else{
//             res.send(result);
//         }
//     })
// };

//   const deleteUser = (req, res) => {
//     const data = req.params.userid;  
//     const query = 'DELETE FROM user WHERE userid = ?';

//     connection.query(query, [data], function(error, result) {
//         if (error) {
//             console.log("Error..", error.sqlMessage);
//             res.status(500).send({ error: error.sqlMessage });
//         } else {
//             res.send({ message: "User deleted successfully", result });
//         }
//     });
// };



// const put = (req, res) => {
//     const data = [  req.body.username, req.body.useremail, req.body.dob,    req.params.acc_id];
    
//     const query = 'UPDATE accounts SET username = ?, useremail = ?, dob = ? WHERE userid = ?';
//     connection.query(query, data,function(error, result){
//         if(error){
//             console.log("Error..", error.sqlMessage);
//         }
//         else{
//             res.send(result);
//         }
//     })
// };


// module.exports = {get, post, deleteUser,  put}




const connection = require('../../Model/db');


// GET all users
const getUsers = (req, res) => {
  const query = 'SELECT * FROM user';
  connection.query(query, function(err, result)  {
    if (err){
       console.log ( "Error....", error.sqlMessage );
    }else{
        res.send(result);
    }
    
  });
};


const getUser = (req, res) => {
  const { userid } = req.params;
  const query = 'SELECT * FROM user WHERE userid = ?';
  connection.query(query, [userid], (err, result) => {
      if (err){
       console.log ( "Error....", error.sqlMessage );
    }else{
        res.send(result);
    }
    
  });
};

// POST add new user
const addUser = (req, res) => {
  const data = req.body; // expects keys: username, useremail, password, dob, status
  const query = 'INSERT INTO user SET ?';
  connection.query(query, data, (err, result) => {
      if (err){
       console.log ( "Error....", error.sqlMessage );
    }else{
        res.send(result);
    }
    
  });
};

// PUT update full user by userid
const updateUser = (req, res) => {
  const { userid } = req.params;
  const data = req.body; 
  const query = 'UPDATE user SET ? WHERE userid = ?';
  connection.query(query, [data, userid], (err, result) => {
     if (err){
       console.log ( "Error....", error.sqlMessage );
    }else{
        res.send(result);
    }
    
  });
};

// PATCH partial update user
const patchUser = (req, res) => {
  const { userid } = req.params;
  const data = req.body;
  const query = 'UPDATE user SET ? WHERE userid = ?';
  connection.query(query, [data, userid], (err, result) => {
      if (err){
       console.log ( "Error....", error.sqlMessage );
    }else{
        res.send(result);
    }
    
  });
};

// DELETE user
const deleteUser = (req, res) => {
  const { userid } = req.params;
  const query = 'DELETE FROM user WHERE userid = ?';
  connection.query(query, [userid], (err, result) => {
      if (err){
       console.log ( "Error....", error.sqlMessage );
    }else{
        res.send(result);
    }
    
  });
};


// const updateUserStatus = (req, res) => {
//   const { id } = req.params;
//   const { status } = req.body;

//   const sql = "UPDATE Users SET status = ? WHERE userid = ?";
//   connection.query(sql, [status, id], (err, result) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json({ message: "Status updated successfully" });
//   });
// };

// const updateUserStatus = (req, res) => {
//   const { id } = req.params;
//   let { status } = req.body;

//   // Capitalize first letter
//   status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

//   const sql = "UPDATE User SET status = ? WHERE userid = ?";
//   connection.query(sql, [status, id], (err, result) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json({ message: "Status updated successfully", status });
//   });
// };

const updateUserStatus = (req, res) => {
  const { id } = req.params;
  let { status } = req.body;

  // Capitalize first letter
  status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

  const sql = "UPDATE User SET status = ? WHERE userid = ?";
  connection.query(sql, [status, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    // Updated row confirm bhejna
    res.json({ 
      message: "Status updated successfully", 
      userid: id, 
      newStatus: status 
    });
  });
};






module.exports = { getUsers, getUser, addUser, updateUser, patchUser, deleteUser,updateUserStatus };
