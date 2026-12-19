
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

  const stl = {
    backgroundColor: "skyblue",
    color: "black",
    height: "400px",
    width: "200px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px",
    boxSizing: "border-box",
    borderRadius: "5px"
  }

  const handledelete = async (idd) => {
    try {
      const del = await axios.delete(`http://localhost:5000/api/del/${idd}`)
      console.log(del)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={stl}>

      <img
        src={image}
        alt={name}
        style={{
          height: "200px",
          width: "180px",
          objectFit: "cover"
        }}
      />

      <h2>{name}</h2>

      <h4>₹ {price}</h4>

      <button
        onClick={() => handledelete(pid)}
        style={{
          padding: "10px 20px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "10px"
        }}
      >
        Delete
      </button>

    </div>
  )
}
