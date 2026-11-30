import { useState } from "react"
import {auth} from '../firebase/firebaseinit'
import { createUserWithEmailAndPassword } from 'firebase/auth';
function SignUp({cancel}){

    const [email, setEmail]  = useState('')
    const [password, setPassword] = useState('')

    const handleSignUp = async function(e){
        try{
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    if(userCredential.user){
        alert("User Created Successfully")
    }
    else{
        alert("User Not Created")}
    }catch(error){
        alert(error.message)
    }
    }

return(<>
    <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000
    }}>

        <div style={{
            backgroundColor: "white",
            padding: "30px",
            width: "350px",
            borderRadius: "10px",
            boxShadow: "0 0 10px gray"
        }}>

            <h2>Sign Up</h2>

            <input type="email" placeholder="Enter Email"  autoComplete="off"
            onChange={(e)=>{setEmail(e.target.value)}}/>
            <br /><br />

            <input type="password" placeholder="Enter Password" autoComplete="new-password" 
            onChange={(e)=>{setPassword(e.target.value)}}/>
            <br /><br />

            <button onClick={handleSignUp}>Sign Up</button>

            <button
                onClick={() => cancel(false)}
                style={{ marginLeft: "10px" }}
            >
                Cancel
            </button>

        </div>
    </div>
    
    </>)
}
export default SignUp