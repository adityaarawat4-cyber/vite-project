function TableRow ({item, deleteStudent}){ 
    const {id, name, course, fees, gender} = item;
    return (
           <tr className={item.gender === "female" ? "bg-amber-400" : ""} >
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.course}</td>
                        
                            <td>{item.gender}</td>
                            <td>{item.fees}</td>
                            <td><button onClick={() => deleteStudent(id)}>Delete</button></td>
                        </tr>
    )
}
export default TableRow