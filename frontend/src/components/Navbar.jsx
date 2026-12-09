import React from 'react'
import { Link } from 'react-router-dom'

function Navbar(){
    return (
    <nav className="bg-blue-500 text-2xl p-4 text-white">
        <h1 className="text-xl font-bold">Student Management System</h1>
       <Link to="/concl"className="mt-3"> Conclusion</Link>
       <Link to="/register"className="mt-3"> Register</Link>
       <Link to="/login"className="mt-3"> Login</Link>

    </nav>
    )
}

export default Navbar