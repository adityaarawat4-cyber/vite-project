import { useState } from "react";
function Counter(){
const [count, setCount] = useState(0);

const [error, seterror] = useState("");


const incrementHandler = () => {
  if(count < 10){
    setCount(count + 10)
    seterror("")
  }
  else {
     seterror("the number is greater than 10")
    }
}
const decrementHandler = () => {
      if(count >- 10){
       setCount(count - 10)
       seterror("")
      }
      else{
        seterror("the number is less than 0")
       }
        
}
    return(
        <div className="bg-slate-800 text-white p-5 flex flex-col items-center">
        <h2 className="text-3xl mb-4">{count}{error}</h2>
        <div className="flex items-center p-5">
            <button onClick={incrementHandler} className="px-4 py-2 bg-yellow-100">increment</button>
            <button onClick={decrementHandler} className="px-4 py-2 bg-blue-300">decrement</button>
              
        </div>
        </div>
    )
}    
export default Counter;