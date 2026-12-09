import Student from "../model/student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";


// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    // audit log
     logger.info("all student fetch")
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST - Add student

export const addStudent = async (req, res) => {
  try {
    let imageUrl = "";
    let imagePublicId = "";

    // Image upload
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    // Create student
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashedPassword,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });

    logger.info("new student added", {
      studentId: student._id
    });

    return res.status(201).json({
      message: "Student created successfully",
      student: student
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


// GET one student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }
    logger.info("get student",{
            studentId:student._id
           });

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    logger.info("new student update",{
            studentId:student._id
           });
    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }
  res.status(200).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }
    logger.info("new student delete",{
            studentId:student._id
           });
   
    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// registerstudent
export const registerStudent = async (req, res) => {
  try{
    const hasedPassword=await bcrypt.hash(req.body.password,10);//request coming password are hashed  using bcrypt
    const student=await Student.create({
      name:req.body.name,
      email:req.body.email,
      department:req.body.department,
      age:req.body.age,
      password:hasedPassword,
      role:"student"
    });
    res.status(201).json({message:"student registered successfully"});
     logger.info("new student redgister",{
            studentId:student._id
           });

  }
  
  catch(err){
    res.status(500).json({message:err.message});
  }

  
}

//login page

export const loginStudent=async(req,res)=>{
  try{
      const student=await Student.findOne({email:req.body.email}).select("+password");
      if(!student)
        {
        return res.status(404).json({message:"student not found"});
        }
      const isMatch=await bcrypt.compare(req.body.password,student.password);
      if(!isMatch)
        {
       return res.status(401).json({message:"Invalid credentials"});
        }
//cretae zwt token
        const token=jwt.sign(
          { id:student._id },
          process.env.JWT_SECRET,
          {expiresIn:"1d"});
//store token in httponly
          res.cookie("token",token,
            {
              httpOnly:true,
              secure:true,
              sameSite:"none",
              maxAge:24*60*60*1000
             })
  res.json({success:true,message:"login successful"});

     }
catch(error){
  console.error("loginerror",error.message);
  return res.status(500).json({
    success:false,
    message:error.message||"login failed"
  })
}
 logger.info("student login", {studentId:student._id})
}

 export const getProfile=async(req,res)=>{
  try{
    const student=await Student.findById(req.user.id).select("-password");
    res.json({success:true,student});
  }
  catch(error){
    res.status(500).json({success:false,message:error.message});
  }
}  