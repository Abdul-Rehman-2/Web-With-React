import { useState } from "react";
import {addDoc, setDoc,doc, collection} from 'firebase/firestore'
import {db} from '../firebase/firebaseinit'
function AddItems(){

    const [itemName, setItemName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice]  = useState(0)
  // const productInfo = [
  //       { pname:'Perfume', quantity:10},
  //       { pname:'Hair Oil', quantity:20},
  //       { pname: 'Facewash', quantity: 30},
  //       {pname:'Nail Polish', quantity: 40}
  //   ]
    const handleSubmit = async function (e) {
        e.preventDefault();
        const docID = await addDoc(collection(db, 'pstock'), {item:itemName, quantity: quantity})
        alert(docID.id)
              await setDoc(doc(collection(db, 'pprice'), docID.id),{item: itemName, price:price})
      }

    return(
        <div style={{ padding: "50px", boxSizing: "border-box"}}>
        <h1 >Add  Items</h1> 
        
        <form onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", margin: "50px", 
             border: "1px solid", padding: "50px"}}>

          <div style={{display:"flex", gap: "50px"}}>    
          <div style={{display: "flex", flexDirection:"column", gap:"5px", alignItems: 'start'}}>
              <label > Item    </label>
              <input type="text" value={itemName}
                onChange={(e) => setItemName(e.target.value)} />
          </div>
          
          <div style={{display: "flex", flexDirection:"column", gap:"5px", alignItems:"start" }}>
              <label>Quantity</label>
              <input type="text" value={quantity}
                onChange={(e) => setQuantity(e.target.value)}/>
          </div>
          </div>
          

         <div style={{display:"flex", gap:"100px", justifyContent:"start"}}>   
          <div style={{display: "flex", flexDirection:"column",  gap:"50", alignItems: "start"}}>
              <label>price</label>
              <input type="text" value={price}
                onChange={(e) => setPrice(e.target.value)}/>
          </div>
          <button type="submit" style={{padding: "5px 30px 5px 30px"}}>Add Item</button>        
          </div>
        </form>    
        </div>
    )
}
export default AddItems