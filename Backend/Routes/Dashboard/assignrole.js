const express = require("express");
const router = express.Router();
const {
  getAssignRoles,
  getRolesByUser,
  assignRoles,
  removeRole
} = require("../../Controllers/Dasboard/assignrole");




// // GET all AssignRole mappings
// router.get("/assignrole", getAssignRoles);

// GET all roles for a specific user
router.get("/:userid", getRolesByUser);

// POST assign multiple roles to a user
router.post("/", assignRoles);

// // DELETE remove a role from a user
// router.delete("/assignrole/:userid/:roleid", removeRole);



module.exports = router;
