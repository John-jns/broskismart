import axios from 'axios'
import React, {useState} from 'react'
import { Link } from 'react-router-dom'
const Signin = () => {
// define states 
const [email,setEmail] = useState("")
const [password,setPassword] = useState("") 
// define three states of hosting data 
const [loading,setLoading] = useState("")
const [success,setSuccess] = useState("")
const [error,setError] = useState("")
// function to sign in user 
const handlesubmit = async (e) => {
  e.preventDefault()
  setLoading("Please wait ...")
  // create a digital envelope to store user inputs 
  const formdata = new FormData()
  formdata.append ("email",email)
  formdata.append ("password",password)
  try {
    const response = await axios.post ("http://samuelmbuni.alwaysdata.net/api/signin",formdata)
    setSuccess(response.data.message)
    setLoading("")
  }catch (error){
    setError(error.message)
    setLoading("")
  }
} 
  return (
    <div className='row mt-3 justify-content-center'>
      <div className='col-md-6 card shadow'>
      <h1 className='text-danger'>Sign In 🔐</h1>
      {/* bind the states  */}
      <h2 className='text-danger'>{loading}</h2>
      <h2 className='text-success'>{success}</h2>
      <h2 className='text-warning'>{error}</h2>
      <form action="" onSubmit={handlesubmit}>
        <input type="email" className='form-control' placeholder='Email ✉️' onChange={(e) => setEmail(e.target.value)}/> <br />
        <input type="password" className='form-control' placeholder='Password 🔑' onChange={(e) => setPassword(e.target.value)} /><br />
        <input type="submit" className='btn btn-primary col-md-6 w-100' value="sign in 🔓" /><br />
        <p>Don't have an account? <Link to="/signin">Signup</Link> </p>
      </form>
      </div>
    </div>
  )
}

export default Signin