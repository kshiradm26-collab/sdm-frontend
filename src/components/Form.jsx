
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from 'axios'

export default function Form() {
  const [data, setData] = useState({
    pname: '',
    pimage: '',
    price: 0
  })

  const [products, setProducts] = useState([])

  const handle = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/add", data)
      console.log(res)
      alert("Data added")

      setData({
        pname: '',
        pimage: '',
        price: 0
      })

      func()
    } catch (error) {
      console.log(error)
      alert(error)
    }
  }

  const func = async () => {
    try {
      const api = await axios.get("http://localhost:5000/api/get")
      setProducts(api.data.data)
      console.log(api)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    func()
  }, [])

  return (
    <div style={styles.container}>

      <div style={styles.formBox}>
        <h2 style={styles.heading}>Add New Product</h2>
        <p style={styles.subtitle}>Enter product details below</p>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Product Name</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter product name"
            name="pname"
            onChange={handle}
            value={data.pname}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Image URL</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter image URL"
            name="pimage"
            onChange={handle}
            value={data.pimage}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Price</label>
          <input
            style={styles.input}
            type="number"
            placeholder="Enter product price"
            name="price"
            onChange={handle}
            value={data.price}
          />
        </div>

        <button style={styles.button} onClick={handleSubmit}>
          Add Product
        </button>
      </div>

      <div style={styles.productSection}>
        <h2 style={styles.productHeading}>Our Products</h2>

        <div style={styles.productList}>
          {products.map((prod, idx) => (
            <Card
              key={idx}
              image={prod.pimage}
              name={prod.pname}
              price={prod.price}
              pid={prod._id}
            />
          ))}
        </div>
      </div>

    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f4f6f9',
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif'
  },

  formBox: {
    maxWidth: '450px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)'
  },

  heading: {
    textAlign: 'center',
    marginBottom: '8px',
    color: '#222',
    fontSize: '26px'
  },

  subtitle: {
    textAlign: 'center',
    color: '#777',
    marginBottom: '25px',
    fontSize: '14px'
  },

  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '18px'
  },

  label: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#333'
  },

  input: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '7px',
    outline: 'none',
    fontSize: '15px',
    width: '100%',
    boxSizing: 'border-box'
  },

  button: {
    width: '100%',
    padding: '13px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '7px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '5px'
  },

  productSection: {
    marginTop: '45px'
  },

  productHeading: {
    textAlign: 'center',
    color: '#222',
    marginBottom: '25px'
  },

  productList: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px'
  }
}
