import axios from 'axios'
import React,{useState} from 'react'

const Addproduct = () => {
// declare the states 
const [product_name,setProductName] = useState("")
const [product_description,setProductDescription] = useState("")
const [product_cost,setProductCost] = useState("")
const [product_photo,setProductPhoto] = useState("")

// define states for hosting data 
const [loading,setLoading] = useState("")
const [success,setSuccess] = useState("")
const [error,setError] = useState("")

// function to handle submit 
const handlesubmit = async (e) => {
  e.preventDefault()
  setLoading("please wait ...")
  // create digital envelope 
  const formdata = new FormData()
  formdata.append("product_name",product_name)
  formdata.append("product_description",product_description)
  formdata.append("product_cost",product_cost)
  formdata.append("product_photo",product_photo)
  try{
    const response = await axios.post("http://samuelmbuni.alwaysdata.net/api/addproduct",formdata)
    // update success 
    setSuccess(response.data.message)
    // update loading 
    setLoading("")
  }
  catch (error){
    setError(error.message)
    setLoading("")
  }
}
  return (
    <div className='row mt-3 justify-content-center'>
      <h1>Add Product 🍜</h1>
      {/* bind the states  */}
      <h2 className='text-danger'>{loading}</h2>
      <h2 className='text-success'>{success}</h2>
      <h2 className='text-warning'>{error}</h2>
      <div className='col-md-6 card shadow text-start'>


      <form action="" onSubmit={handlesubmit}> 
        <label htmlFor="">product name 🍱</label>
        <input type="text" className="form-control"onChange={(e) => setProductName(e.target.value)}/><br />
        <label htmlFor="">Description 🤔</label>
        <input type="text" className="form-control" onChange={(e) => setProductDescription(e.target.value)}/><br />
        <label htmlFor="">Cost(ksh) 💰</label>
        <input type="num" className="form-control" onChange={(e) => setProductCost(e.target.value)}/><br />
        <label htmlFor="">Product photo 📁</label>
        <input type="file" accept='image/*' className="form-control" onChange={(e) => setProductPhoto(e.target.files[0])}/><br />
        <input type="submit" className='btn btn-primary col-md-6 w-100' value="Add product" /><br />
      </form>
      </div>
    </div>
  )
}

export default Addproduct