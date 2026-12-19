import React from 'react'
import { useState,useEffect } from 'react'


export default function  State() {
    // const [state,setState]=useState(initial value)
    const [text,setText]=useState("MERN")
    const [num,SetNum]=useState(0)
    const add=()=>{
        SetNum(num+1)
    }
    const sub=()=>{
        SetNum(num-1)
    }
    const [color,setColor]=useState(false)
    // useEffect(function,[depedency array])
    useEffect(()=>{
console.log("hey,I am Kshira")
    },[num,color])
  return (
    <div style={{backgroundColor:color? "black":"white"}}> 
        <p>{text}</p>
        <button onClick={()=>setText("Kshira")}>Change Text</button>
        <br />
        <button onClick={add}>+</button>
        <p>{num}</p>
        <button onClick={sub}>-</button>
        <br />
        <button onClick={()=>setColor(!color)}>toggle</button>
    </div>
  )
}
