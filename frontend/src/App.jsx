import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import Counter from "./components/Counter";
import { Route, Routes } from "react-router-dom";
import About from "./components/About";
import Settings from "./components/Settings";
import Students from "./components/Students";
import Concl from "./components/Concl";
import Crash from "./pages/Crash";
import ErrorBoundary from "./components/ErrorBoundary";
import Register from "./pages/Register";



const App = () => {
  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <ErrorBoundary>
        <Routes>
          <Route path="/"element={<DashBoard/>}/>
          <Route path="/about"element={<About/>}/>
          <Route path="/students"element={<Students/>}/>
          <Route path="/settings"element={<Settings/>}/>
          <Route path="/concl"element={<Concl/>}/>
           <Route path="/register"element={<Register/>}/>
          <Route path="/crash" element={<Crash/>}/>

          <Route path="/login"element={<Login/>}/>
        </Routes>
       
        </ErrorBoundary>
       
      </div>
      <Footer/>
     
      
     
    </>
  );
};

export default App;
