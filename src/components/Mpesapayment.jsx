import axios from 'axios'
import React, { useState } from 'react'
import {useLocation} from "react-router-dom"
const Mpesapayment = () => {
  const {singleproduct} = useLocation().state || {}
  const imagepath = "http://samuelmbuni.alwaysdata.net/static/images/"
  // declare states here 
  const [phone,setPhone] = useState("")
  // 3 states for hosting data 
  const [loading,setLoading] = useState("")
  const [success,setSuccess] = useState("")
  const [error,setError] = useState("")

  // function to make payment 
  const handlesubmit = async (e)=>{
    e.preventDefault()
    setLoading("Please wait ...")
    // create digital envelope 
    const formdata = new FormData()
    formdata.append("phone",phone)
    formdata.append("amount",singleproduct.product_cost)
    try {
      const response = await axios.post("http://samuelmbuni.alwaysdata.net/api/mpesa_payment",formdata)
      // update success 
      setSuccess(response.data.message)
      // update loading 
      setLoading("")
    }
    catch(error){
      setError(error.message)
      setLoading("")
    }
  }
  return (
    <div className='row justify-content-center '>
      <h1 className='text-info'>Make payment-lipa na mpesa</h1>
      <div className="card shadow col-md-8 p-4">
        {/* image goes here  */}
            <img src={imagepath + singleproduct.product_photo} alt="" style={{height:"356px", objectFit:"contain"}}/>
        <h2 className='text-warning  text-start'>{singleproduct.product_name}</h2>
        <p className='text-start'>{singleproduct.product_description}</p>
        <b className='text-warning text-start'>Ksh {singleproduct.product_cost}</b><br />
        {/* bind states  */}
         <h2 className='text-danger'>{loading}</h2>
      <h2 className='text-success'>{success}</h2>
      <h2 className='text-warning'>{error}</h2>
        <form action="" onSubmit={handlesubmit}>
          <input type="number" className="form-control" placeholder='Enter phone +254XXXXXXXXXX' onChange={(e)=> setPhone(e.target.value)}/><br /><br />
          <button type="submit"className='btn btn-danger w-100'>make payment</button>
        </form>

      </div>
    </div>
  )
}

export default Mpesapayment