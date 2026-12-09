
import express from "express";
import { registerStudent,loginStudent } from "../controller/studentController.js";
import authMiddleware from "../middleware/authMiddlewarre.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    getProfile
} from "../controller/studentController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// router.get("/", getStudents);
// router.post("/login",loginStudent)

// router.get("/:id", getStudent);

// router.put("/:id", validateSchema, updateStudent);

// router.delete("/:id", deleteStudent)

// router.post("/register", validateSchema, registerStudent);

// router.post("/login",loginStudent)



// // Image upload testing API
// router.post("/upload", upload.single("file"), (req, res) => {

//     if (!req.file) {
//         return res.status(400).json({
//             message: "No file uploaded",
//             success: false
//         });
//     }

// router.post("/",  upload.single("file"),validateSchema, addStudent);
// router.post("/profile",authMiddleware,roleMiddleware("admin"),addStudent)

// router.get("/profile", authMiddleware, getProfile)

// router.post("/register", validateSchema, registerStudent);

// r
//     return res.status(200).json({
//         message: "Image uploaded successfully",
//         success: true,
//         filename: req.file.filename,
//         path: req.file.path
//     });
//});

router.get("/",getStudents);
router.post("/",addStudent);
router.put("/",updateStudent);
router.delete("/", deleteStudent);

export default router;

  


/*import express from "express";

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent
} from "../controller/studentController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getStudents);

// Registration
router.post("/register", registerStudent);

// Add student with optional image
router.post("/", upload.single("file"), validateSchema, addStudent);

// Get student by ID
router.get("/:id", getStudent);

// Update student
router.put("/:id", validateSchema, updateStudent);

// Delete student
router.delete("/:id", deleteStudent);

// Image upload test
router.post("/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        });
    }

    res.status(200).json({
        message: "Image uploaded successfully"
    });
});

export default router;
*/