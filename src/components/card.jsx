
import { HomeIcon, Tag, TagIcon} from "lucide-react"

//props - in react we can pass down the data to child components using props object parameter.
// in react we can  only passdown data from parent to child compnent.
function Card({title , onSale , children}){
    //props = {title="Card 1" , props.onSale:true}
    //destructuring - 


    //array and objects - we can destructur array and objects 
    // getting the value of array and object as variables



//     const color = ["red" , "blue" , "green"];
//     const [col1 , col2 , col3] = color;
// // before destructuring 
// color[1]
// //after
// col1

// const user = {name:"aditya" , course:"ba"}
// const{ course , name} = user

    return (
        <div className={`card ${onSale ? "on-sale" : ""}`}>
        {/* {conditional rendering} */}
        {
            onSale ? <TagIcon className="card-icon"/>
            :
               <HomeIcon className="card-icon"/>
        }

        {
            onSale &&
            <p>price: 200000</p>
        }
        
        <h1>{title}</h1>
        <p>efers to various lists for learning vocabulary, exploring Indigenous Australian languages (50 Words Project), or meeting writing requirements; it can mean 50 specific, useful, or diverse words, often presented with definitions, exam</p>
        {children}
         </div>
         
    )

}
export default Card;