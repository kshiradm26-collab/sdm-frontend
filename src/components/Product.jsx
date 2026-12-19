import React from 'react';
import Card from './Card';
import Image from '../assets/image.png';
import { useNavigate } from 'react-router-dom';


export default function Product({images,name,price}) {
  const nav=useNavigate()
  return (
    <> 
    <div style={{display:"flex",gap:"10px"}}>
      <button onClick={()=>nav("/")}>Home</button>
      <button onClick={()=>nav("/sdm")}>About</button>
    <Card image={Image} name={"Screenshot"} price={"$500"}/>
    <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5kpXpbvANJ-KSSxBnAPhj-bh1F8PpUoFkZA7VGZJhxw&s=10"} name={"Doomsday"} price={"$2000"}/>
    <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSTyiIixUyjX6grB0VhWPlHw_JYkpkFo-b8pwdXEIOhw&s=10"} name={"Watch"} price={"$5000"}/>
    <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGBqprUkFYNLlcacJmnvCdSSaGZJeyak-s2za5TPvYoA&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSTyiIixUyjX6grB0VhWPlHw_JYkpkFo-b8pwdXEIOhw&s=10"} name={"laptop"} price={"$5000"}/>
    
    </div>

    </>
  )
}
