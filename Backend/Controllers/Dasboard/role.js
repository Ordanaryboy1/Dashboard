const connection = require('../../Model/db');


const get= (req, res) => {
    let query = 'SELECT * FROM role';
    connection.query(query, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

const post = (req, res) => {
    const data = req.body;
    const query = 'INSERT INTO role SET ?';
    connection.query(query, data, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


// ================= DELETE ROLE =================
const deleteRole = (req, res) => {
  const { id } = req.params;
console.log(id)
  connection.query("DELETE FROM role WHERE roleid = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.json({ message: "✅ Role deleted successfully" });
  });
};



module.exports = {get, post, deleteRole}