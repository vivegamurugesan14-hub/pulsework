import { useEffect, useState } from "react";
import React from "react";
import StudentCard from "../components/StudentCard";
import { Button } from "@/components/ui/button";
import StudentDetail from "@/components/StudentDetail";
import StudentForm from "@/components/StudentForm";
import socket from "@/service/socket";
function DashBoard() {
  //  const[students,setStudents]=useState([]);
  //  useEffect(()=>{
  //     document.title="Student count:"+students.length
  //  },[students])
  //  const addStudents=(student)=>{
  //     setStudents([...students,student])
  //  }

  // return(
  //     // <div className='flex-1 bg-gray-100 p-6'>
  //     //     <h2 className='mb-5 text-2xl font-bold'> Dashboard</h2>
  //     //    <div className='grid grid-cols-3 shadow'>
  //     //     <StudentCard name="vivega" roll="123" />
  //     //     <StudentCard name=" nithya" roll="234" />
  //     //      <StudentCard name="lagadhi" roll="678"/>

  //     //    </div>

  //     //</div>
  // <>
  // <h1>
  //     Dashbord
  // </h1>
  // <p>
  //     Students count:{students.length}
  // </p>
  // <StudentForm addOn={addStudents}/>
  // <>
  // {students.map((s,index)=>
  //    (
  //     <StudentDetail key={index} {...s}/>
  //    )
  // )}
  // </>

  // </>
  // )

  return (
    <div>
      <h1>Student Dashboard</h1>
      <p>Welcome to Student Management System</p>
      <p>Chech the browser console for Socket.IO connects</p>
    </div>
  );
}
export default DashBoard;
