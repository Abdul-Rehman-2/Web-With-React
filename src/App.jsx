
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Bucket from './pages/Bucket'
import AddItems from './pages/Additems'
import SignIn from './pages/SignIn'

function App(){
    return(       
        <BrowserRouter>
        <nav style={{display:"flex", justifyContent:"space-between", gap:"20px"}}>
            <ul style={{ display:'flex', gap:"20px"}}>
               <Link to = "/home">Home</Link>
               <Link to ="/services">Services</Link>
               <Link to='/bucket'>Bucket</Link>
               <Link to='/addItem'>Add-Item</Link>
               <Link to="/signin">SignIn</Link>
            </ul>
              {/* <div style={{background:"lightgray", padding: "5px", margin: "auto", 
                marginRight:"10px", border:"1px solid gray",textAlign: "center",  
                alignItems:"center", lineHeight:""}}>
                
                    <Link to="/signin">SignIn</Link>
              </div> */}
        </nav>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path="/home" element={<Home/>} ></Route>
            <Route path="/services" element={<Services/>}></Route>
            <Route path="/bucket" element={<Bucket/>}></Route>
            <Route path="/additem" element={<AddItems/>}></Route>
            <Route path="/signin" element={<SignIn/>}> </Route>
        </Routes>       
        </BrowserRouter>
     )
}
export default App