const Student = require("../models/Student");
exports.addStudent = async (req,res)=>{
    const student = new Student(req.body);
    await student.save();
    res.send(student);
}
exports.getStudents = async (req,res)=>{
    const students = await Student.find();
    res.send(students);
}
exports.updateStudent = async (req,res)=>{
    await Student.findByIdAndUpdate(req.params.id,req.body);
    res.send("Updated");   
}
exports.deleteStudent = async (req,res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.send("Deleted");
}
