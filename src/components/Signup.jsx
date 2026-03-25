import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const Signup  = () => {

  // declare the states here 
  const [username,setUsername] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [phone,setPhone] = useState("")


  // define three states for hosting data 
  const [loading,setLoading] = useState("")
  const [success,setSuccess] = useState("")
  const [error,setError] = useState("")
  // function to sign up user 
  const handlesubmit =async (e) => {
    e.preventDefault()
    setLoading("plaese wait ...")
    // create a digital envelope to store user inputs 
    // nb : its empty and we need to append(add/attach) 
    const formdata = new FormData()
    formdata.append ("username",username)
    formdata.append ("email",email)
    formdata.append ("password",password)
    formdata.append ("phone",phone)

    try {
      const response = await axios.post("http://samuelmbuni.alwaysdata.net/api/signup", formdata)
      // update setSuccess 
      setSuccess(response.data.message)
      // update set loading 
      setLoading("")
    } catch (error) {
      setError(error.message)
      setLoading("")
    }
  }
  return (
    <div className='row mt-1 justify-content-center'>
      <div className='col-md-6  card shadow'>
        <h1 className='text-primary'>Signup 👥</h1>
        {/* bind the states  */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>
        <form action="" onSubmit={handlesubmit}>
          <input type="text" className="form-control" placeholder='👤 Enter Username' onChange={(e) => setUsername(e.target.value)}/><br />
          <input type="email" className="form-control" placeholder='📧 Enter Email' onChange={(e) => setEmail(e.target.value)}/><br />
          <input type="password" className="form-control" placeholder='🔒 Enter Password' onChange={(e) => setPassword(e.target.value)}/><br />
          <input type="tel" className="form-control" placeholder='📱 Enter Phone' onChange={(e) => setPhone(e.target.value)}/><br />
          <input type="submit" className='btn btn-primary col-md-6 w-100' value="Sign up 👍" /><br />
          <p>Already have an account? <Link to="/signin">Signin</Link></p>
        </form>
      </div>
    </div>
  )
}

export default Signup