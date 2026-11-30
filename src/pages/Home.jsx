import {useEffect, useState } from 'react'
import {db} from '../firebase/firebaseinit'
import {collection, getDocs} from 'firebase/firestore'

function Home(){ 
    
    const  [quantity, setQuantity] = useState(10)
    
    const [productInfo, setProductInfo] = useState([])
    
    useEffect(() => {
    
        const fetchData = async()=>{
           try{
            const dataSnapShot =await getDocs(collection(db, 'pstock'))
            const items = dataSnapShot.docs.map((doc)=>({
                id:doc.id,
                pname:doc.data().item,
                quantity:doc.data().quantity
            }))

            setProductInfo(items)

           }catch(error){
            alert(error)
            console.log(error)
           }


        }

        fetchData()
    
    },[])





    const quantityHandling = function(){               
        if(quantity > 0)
            setQuantity(quantity-1)
    }
    return(
        <div>            
            <main  style={{display:"flex", justifyContent:"center"}}>
                
                
               
                <div style={{width:"70%", height:"100vh",border: "1px solid black" }}>
                    <h1>Saeed Ghani Brand</h1>
                    <div style={{display:"flex", flexWrap:"wrap", gap:'10px', margin:"10px"}}>
                        

                        {productInfo.map((item) =>  (   
                        <div style={{border:"1px solid black", padding:"10px", width:"200px"}}>
                           <h2>{item.pname}</h2>
                           <h5>Quantity - {item.quantity}</h5>
                           <button onClick={quantityHandling} style={{padding:"20px", width:'100%', background:"pink"}} >Buy</button>
                        </div>
                         )) }

                      
                    </div>
                    <hr />
                </div>
            </main>
            
            
            
        </div>
        
    )
}

export default Home