const express = require("express");
const router = express.Router();
const{
    addStudent,
    getStudents,
    updateStudent,
    deleteStudent
}=require("../controller/studentController");

router.post("/add",addStudent);
router.get("/all",getStudents);
router.put("/update/:id",updateStudent);
router.delete("/delete/:id",deleteStudent);

module.exports = router;