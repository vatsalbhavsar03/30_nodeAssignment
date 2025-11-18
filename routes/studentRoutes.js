

const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Get all students
router.get("/", async (req, res) => {
    const students = await Student.find();
    res.render("index", { students});
});

// Create - show form
router.get("/add", (req, res) => {
    res.render("add");
});

// Create - add student
router.post("/add", async (req, res) => {
    const { name, rollNo, subject, marks, grade } = req.body;
    await Student.create({name,rollNo,subject,marks,grade});
    res.redirect("/");
});


// Update - show edit form
router.get("/edit/:id", async (req,res) => {
    const student = await Student.findById(req.params.id);
    res.render("edit", {student});
});


// Update - edit
router.put("/edit/:id", async (req,res) => {
    const {name,rollNo,subject,marks,grade} = req.body;
    await Student.findById(req.param.id, { name,rollNo,subject,marks,grade});
    res.redirect("/");
});

// Delete
router.delete("/delete/:id", async (req,res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

module.exports = router;

