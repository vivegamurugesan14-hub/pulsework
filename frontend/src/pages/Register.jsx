import {useState} from 'react';
import { registerStudent } from "../service/StudentApi";

function Register() {
    const [form, setFormData] = useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:"",
    });
    //update form data
    const handleChange=(e)=>{
        setFormData({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    //register student
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
             await registerStudent(form);
             alert("Registration successful");
        }
        catch(err){
          alert(err.response?.message || "Registration failed");
        }
 
    }
    return(
        
        <div >

            <h2>Student Registration Form</h2>
            <form onSubmit={handleSubmit} className="[&_input]:w-64 [&_input]:h-10 [&_input]:rounded-md [&_input]:border [&_input]:border-gray-500 [&_input]:bg-white [&_input]:px-3 [&_input]:text-black" >
                     <label htmlFor="name">Name:</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required/>
                
                    <br />
                    <label htmlFor="email">Email:</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required/>
                      
                      <br />
                    <label htmlFor="department">Department:</label>
                    <input type="text" name="department" value={form.department} onChange={handleChange} required/>
                       <br />

                    <label htmlFor="age">Age:</label>
                    <input type="number" name="age" value={form.age} onChange={handleChange} />
                      < br />
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" value={form.password} onChange={handleChange} required />
                      < br />
                <button type="submit" >Register</button>
            </form>
        </div>)

}
export default Register;