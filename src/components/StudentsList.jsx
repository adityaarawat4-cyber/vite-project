import { useState } from "react";
import TableRow from "./TableRow";
function StudentsList(){
    const data = [
        {id:1 , name: "aditya" , course: "mern full stack", gender: "male" , fees: 15000},
        {id:2 , name: "adi" , course: " full stack", gender: "male" , fees: 19000},
        {id:3 , name: "addy" , course: "web", gender: "male" , fees: 16000},
        {id:4 , name: "vishali" , course: "data analysis", gender: "female" , fees: 17000 },
        {id:5 , name: "anubhav" , course: "java", gender: "male" , fees: 14000},
    ]
    const [ studentsData , setStudentsData ] = useState(data);

    const deleteStudent = (id) => {
         const filteredStudents = studentsData.filter((item, index) => {
            item.id !== id
         }) 
         setStudentsData(filteredStudents); 
    }
    const addStudent = () => {
        let newStudent = {id: 6, name: "shivani", course: "python", gender: "female", fees: "20000"}
        setStudentsData((prev) => {
            return[
             ...prev,
             newStudent
            ]
        })
    }
   return(
    <div className="p-3" >
      <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>COURSE</th>
                <th>GENDER</th>
                <th>FEES</th>
                <th>ACTION</th>
            </tr>
        </thead>
        <tbody>
            {
                studentsData.map((item , index ) => { 
                    return (
                        item.fees > 2000 &&
                     <TableRow  item={item} key={item.id} deleteStudent={deleteStudent}/>
                    )
                })
            }
        </tbody>
      </table>
      <button onClick={addStudent}>add student</button>
    </div>
   )
}
export default StudentsList;