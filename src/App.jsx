 import React from "react";
 import Card from "./components/Card";
 import Home from "./components/Home";
 import About from "./components/About";
 import Product from "./components/Product";
 import State from "./components/State";
 import Form from "./components/Form";
 import { BrowserRouter,Routes,Route }from "react-router-dom";
  function app(){
    return(
     <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/sdm" element={<About/>}/>
        <Route path="/pd" element={<Product/>}/>
        <Route path="/st" element={<State/>}/>
        <Route path="/form" element={<Form/>}/>
        
        </Routes>
        </BrowserRouter>
      </> 
    )
  }
  export default app;
  