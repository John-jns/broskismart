import axios from 'axios'
import React, {useState,useEffect} from 'react'
import{useNavigate} from "react-router-dom"
import Carousel from './Carousel'
const Getproduct = () => {
    const navigate = useNavigate()
  // declare the states here 
  const [loading,setLoading] = useState("")
  const [products,setProducts] = useState([])
  const [error,setError] = useState("")

  // function to get products 
  const getproducts= async () => {
    setLoading("Please wait ..")
    try {
      const response = await axios.get("http://samuelmbuni.alwaysdata.net/api/getproducts")
      setProducts(response.data)
      setLoading("")
    }
    catch (error) {
      setError("Something went wrong!")
      setLoading("")
    }
  }
  // call the function 
  useEffect(()=>{
    getproducts()
  },[])
  const imagepath = "http://samuelmbuni.alwaysdata.net/static/images/"

  return (
    <div className="row bg-secondary">
      caruosel goes here
      {/* navbar goes here  */}
      <Carousel/>
      <u>
      <h1 className='text-danger bg-secondary'>Available Products</h1>
      </u>
      {/* bind the states  */}
      <h2 className='text-primary'>{loading}</h2>
      <h2 className='text-warning'>{error}</h2>
      {/* map the products  */}
      {products.map(singleproduct => (
        <div className="col-md-3 mb-4">
          <div className="card shadow h-100">
            <img src={imagepath + singleproduct.product_photo} alt="" style={{height:"270px"}}/>
            <div className="card-body bg-danger">
              <h1 className='text-success'>{singleproduct.product_name}</h1>
              <p>{singleproduct.product_description}</p>
              <b className='text-warning'>Ksh {singleproduct.product_cost}</b><br />
              <button className='btn btn-info' onClick={()=>navigate("/makepayment",{state : {singleproduct}})}>Buy Now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Getproduct