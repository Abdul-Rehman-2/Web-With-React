import SignUp from './SignUp'
import { useState } from "react";
import { useNavigate, Navigate } from 'react-router-dom';
import {signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup} from 'firebase/auth'
import {auth} from '../firebase/firebaseinit'  

function SignIn(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignUp, setShowSignUp] = useState(false)

  const navigate =useNavigate()
  const handleSubmit = async function(){
    try{
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      alert(userCredential.user.email)
      
    }catch(error){
      alert(error.message)
    }
    return <Navigate to="/home" />
  }

  const onCancel = function(){
    navigate('/home')
  }
  const controlSignIn =  async function(){
    const provider = new GoogleAuthProvider()
    const userCredential =await signInWithPopup(auth, provider)
    alert(userCredential.user.email)
  } 
  
  return(<>
    
    <div style={{ padding: "50px", boxSizing: "border-box"}}>
        <h1 >Sign In</h1> 
        <form onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", margin: "50px", 
             border: "1px solid", padding: "50px"}}>

          <div style={{display:"flex", gap: "50px"}}>    
          <div style={{display: "flex", flexDirection:"column", gap:"5px", alignItems: 'start'}}>
              <label > Email    </label>
              <input type="text" value={email} autoComplete='off'
                onChange={(e) => setEmail(e.target.value)} />
          </div>
          
          <div style={{display: "flex", flexDirection:"column", gap:"5px", alignItems:"start" }}>
              <label>Password</label>
              <input type="password" value={password} autoComplete='new-password'
                onChange={(e) => setPassword(e.target.value)}/>
          </div>
          </div>
          

         <div style={{display:"flex", gap:"100px", justifyContent:"start"}}>   
          <button type="submit" style={{padding: "5px 30px 5px 30px"}}>SignIn</button>        
          <button onClick={onCancel} style={{padding: "5px 30px 5px 30px"}}>Cancel</button>
          
          </div>
        </form>    
        <button onClick={controlSignIn} style={{cursor:"pointer", backgroundColor:"orange", color:"red", padding:"5px"}}>Google SignIn</button>
        <h5 style={{color:"blue"}}>Don't have account get <span style={{color:"red", cursor:"pointer"}}  onClick={() => setShowSignUp(true)} >
         Sign-Up </span></h5>

        {showSignUp && (
    
        <SignUp cancel = {setShowSignUp} />
        )}        

                


        
        </div>
    </>)
}
export default SignIn