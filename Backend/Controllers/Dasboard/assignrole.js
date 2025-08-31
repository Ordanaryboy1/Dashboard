// const connection = require("../../Model/db");

// //  GET all roles of a specific user
// const getRolesByUser = (req, res) => {
//   const { userid } = req.params;
//   const sql = "SELECT roleid FROM AssignRole WHERE userid = ?";
//   connection.query(sql, [userid], (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(results.map(r => Number(r.roleid))); // ensure integers
//   });
// };

// //  POST assign multiple roles to a user
// const assignRoles = (req, res) => {
//   const { userid, roles } = req.body;

//   if (!userid || !roles || !Array.isArray(roles)) {
//     return res.status(400).json({ error: "userid and roles[] are required" });
//   }

//   // Step 1: Get existing roles of user
//   const getSql = "SELECT roleid FROM AssignRole WHERE userid = ?";
//   connection.query(getSql, [userid], (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });

//     const existingRoles = results.map(r => Number(r.roleid));

//     // Step 2: Filter only new roles to insert
//     const newRoles = roles.filter(role => !existingRoles.includes(Number(role)));

//     if (newRoles.length === 0) {
//       return res.json({
//         message: "No new roles to assign",
//         assignedRoles: existingRoles
//       });
//     }

//     // Step 3: Prepare values for insertion
//     const values = newRoles.map(roleid => [userid, roleid]);
//     const insertSql = "INSERT INTO AssignRole (userid, roleid) VALUES ?";

//     connection.query(insertSql, [values], (err) => {
//       if (err) {
//         console.log("Insert error:", err);
//         return res.status(500).json({ error: err.message });
//       }

//       res.json({
//         message: "Roles assigned successfully",
//         assignedRoles: [...existingRoles, ...newRoles]
//       });
//     });
//   });
// };





// module.exports = {
//   getRolesByUser,
//   assignRoles,
  
// };





const connection = require("../../Model/db");

// -------------------- GET all roles of a specific user --------------------
const getRolesByUser = (req, res) => {
  const { userid } = req.params;
  const sql = "SELECT roleid FROM AssignRole WHERE userid = ?";
  connection.query(sql, [userid], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results.map(r => Number(r.roleid))); // ensure integers
  });
};

// -------------------- POST assign multiple roles to a user --------------------
const assignRoles = (req, res) => {
  let { userid, roles } = req.body;

  if (!userid || !roles || !Array.isArray(roles)) {
    return res.status(400).json({ error: "userid and roles[] are required" });
  }

  // Step 0: Admin exclusive rule
  // Role id 1 = Admin
  if (roles.includes(1)) {
    roles = [1]; // agar Admin select hai, baki roles remove
  }

  // Step 1: Get existing roles
  const getSql = "SELECT roleid FROM AssignRole WHERE userid = ?";
  connection.query(getSql, [userid], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    const existingRoles = results.map(r => Number(r.roleid));

    // Step 2: Delete roles that are no longer selected
    const rolesToRemove = existingRoles.filter(r => !roles.includes(r));
    if (rolesToRemove.length > 0) {
      const deleteSql = "DELETE FROM AssignRole WHERE userid = ? AND roleid IN (?)";
      connection.query(deleteSql, [userid, rolesToRemove], (err) => {
        if (err) return res.status(500).json({ error: err.message });
      });
    }

    // Step 3: Insert new roles
    const newRoles = roles.filter(r => !existingRoles.includes(r));
    if (newRoles.length === 0) {
      return res.json({ message: "Roles updated successfully", assignedRoles: roles });
    }

    const values = newRoles.map(roleid => [userid, roleid]);
    const insertSql = "INSERT INTO AssignRole (userid, roleid) VALUES ?";
    connection.query(insertSql, [values], (err) => {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ message: "Roles updated successfully", assignedRoles: roles });
    });
  });
};

module.exports = {
  getRolesByUser,
  assignRoles,
};
