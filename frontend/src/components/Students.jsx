/*import React, { useState } from 'react'
import axios from 'axios'
import { email } from 'zod';
import { Button } from './ui/button';
//axios
const allowedDomain = "https://jsonplaceholder.typicode.com";

const api=axios.create({
  baseURL:allowedDomain
})

//domain whitelisting
api.interceptors.request.use((config)=>{
  const url=new URL(config.url,config.baseURL);
  if(url.origin!==allowedDomain){
    throw new Error("Request to unallowed domain")
  }
return config;
});


const Students = () => {
  const[students,setStudents]=useState([])
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  const getStudents=async()=>{
    try{
      const response=await api.get("/users");
      setStudents(response.data);
    }catch(error){
      console.error("Error fetching students:",error);
    }
  };
  const addStudent=async()=>{
    try{
      const response=await api.post("/users",{name:name ,email:email});
      setStudents([...students,response.data]);
      setName("");
      setEmail("");
    }catch(error){
      console.error("Error adding student name and email:",error);
    }
  }
  const updateStudent=async(id,updatedData)=>{
    try{
      const response=await api.put(`/users/${id}`,{name,email},updatedData);
      const updatedStudents=students.map((student)=>
        student.id===id?response.data:student
      );
      setStudents(updatedStudents);
    }catch(error){
      console.error("Error updating student:",error);
    }
  };

  //delete
  const deleteStudent=async(id)=>{
    try{
      const response = await api.delete(`/users/${id}`,{name,email})
      const deleteStudent=students.map((student)=> student.id===id?response.data:student
      );
      setStudents(deleteStudent);
    }
    catch(error){
      console.error("error deleting studeent:",error);
    }
  }

  return (
    <div>
      <p>Students Data</p>
      <Button onClick={getStudents}>Get Students</Button>
       <br></br>
       <input type="text" placeholder='enter the name' value={name} 
       onChange={(e) => setName(e.target.value)} />
       <input type="text" placeholder='enter the email' value={email} 
       onChange={(e) => setEmail(e.target.value)} />

       <Button onClick={addStudent}>Add Student</Button>
      <ul>

        {students.map((student)=>(
          <li key={student.id}>
            <br/>
            {student.id}-{student.name}-{student.email}
            <Button onClick={()=>{
              setName(student.name),setEmail(student.email)} }>
               edit
            </Button>
           <Button onClick={()=>updateStudent(student.id , {name: name,email: email
              })}>Update</Button>
              <Button onClick={() => deleteStudent(student.id)}>
                         Delete
                      </Button>
           
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Students
*/

import React, { useState, useEffect } from 'react';

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "../service/StudentApi";

function Student() {

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    });

    const [editId, setEditId] = useState(null);

    // Fetch students
    const fetchStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            console.log("Error fetching:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add and update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = {
                ...formData,
                age: Number(formData.age)
            };

            if (editId) {
                await updateStudent(editId, studentData);
                alert("Student updated successfully");
            } else {
                await addStudent(studentData);
                alert("Student added successfully");
            }

            handleCancel();
            fetchStudents();

        } catch (error) {
            console.log("Submit error:", error.response?.data || error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // Edit student
    const handleEdit = (student) => {
        setFormData({
            name: student.name,
            email: student.email,
            department: student.department,
            age: String(student.age)
        });

        setEditId(student._id);
    };

    // Delete student
    const handleDelete = async (id) => {
        try {
            await deleteStudent(id);
            alert("Student deleted successfully");
            fetchStudents();
        } catch (error) {
            console.log("Delete error:", error.response?.data || error);
            alert("Error in deleting student");
        }
    };

    // Cancel update
    const handleCancel = () => {
        setEditId(null);

        setFormData({
            name: "",
            email: "",
            department: "",
            age: ""
        });
    };

    return (
        <div style={{ padding: "30px" }}>

            <h1>Student Management System</h1>

            <h2>{editId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br />

                <input
                    type="text"
                    name="department"
                    placeholder="Enter department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <br />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="50"
                    required
                />

                <br />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>

                {editId && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            <h2>Student List</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length > 0 ? (
                        students.map((student) => (
                            <tr key={student._id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.department}</td>
                                <td>{student.age}</td>

                                <td>
                                    <button onClick={() => handleEdit(student)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(student._id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No students found</td>
                        </tr>
                    )}
                </tbody>

            </table>

        </div>
    );
}

export default Student;

