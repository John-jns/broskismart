import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesapayment from './components/Mpesapayment';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
    
    <div className="App">
      {/* navbar goes here  */}
      <Navbar/>
      <header className="App-header">
      <h1 className='text-danger'>Welcome to Broskis Mart</h1>
      </header>
      <nav>
        <Link to="/"  className='btn btn-danger m-1'>Getproducts</Link>
        <Link to="/signup" className='btn btn-info m-1'>Signup</Link>
        <Link to="/signin" className='btn btn-success m-1'>Signin</Link>
        <Link to="/addproduct" className='btn btn-secondary m-1'>Addproducts</Link>
      </nav>
      <Routes>
        <Route path='/'element={<Getproduct/>} />
        <Route path='/signup'element ={<Signup/>} />
        <Route path='/signin'element ={<Signin/>} />
        <Route path='/addproduct'element ={<Addproduct/>} />
        <Route path='/makepayment'element={<Mpesapayment/>} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
