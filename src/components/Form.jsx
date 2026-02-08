import React,{useState} from 'react'

const Form = () => {
    const [title , setTitle] = useState("")
    const titleHandler =(event) => {
        //   console.log(event)
        setTitle(event.target.value)
    }

    const [formData, setFormData] = useState(null)
    const inputHandler = (event) => {
        let value = event.target.value;
        let name = event.target.name;
        setFormData((prev) => {
            return{
                ...prev,
                [name]: value
            }
        })
    }
  return (
    <div className='p-5 flex justify-center flex-col gap-4'>
         <div>
            <input type="text" className="border border-gray-500 p-3 " onChange={titleHandler}/>
         </div>

         <div className="p-3 bg-amber-200">
            <input type="text" name="email" placeholder="EMAIL" className="border border-gray-500" onChange={inputHandler}/>
            <input type="text" name="username" placeholder="USERNAME" className="border border-gray-500" onChange={inputHandler}/>
            <input type="text" name="password" placeholder="PASSWORD" className="border border-gray-500" onChange={inputHandler}/>
         </div>
    </div>
  )
}
export default Form




//spread opertsor is used to values outside an array/object into a new array/object 
// ... 
// let arr1 = ["1", "2"]
// let arr2 = ["3", "4"]
// let arr3 = [...arr1, ...arr2 , "5"]