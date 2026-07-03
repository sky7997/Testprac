import {useState} from "react"
import "./login.css"
import { useNavigate } from "react-router-dom"

const Todos = () =>{
    const navigate=useNavigate()
    const [todo,setTodo] = useState("")
    const [todolist,setTodolist] = useState([])
    const [editClick,seteditclick] = useState(false)
    const [editIndex,setEditIndex]=useState()
const addTodo = ()=>{
    setTodolist((list)=>(
       [ ...list,todo]
    ))
    setTodo("")
}
const onEdit =()=>{
      setTodolist((list)=>(
       list.map((item,i)=>(i==editIndex ? todo : item))
    ))
    setTodo("")
    seteditclick(false)
    setEditIndex()
}

const onDelete =(index)=>{
    setTodolist((list)=>(
       list.filter((item,i)=>(i != index))
    ))
}

return (
    <div>
        <h1>Notes</h1>
        <button onClick={()=>navigate("/main")}>Main</button>
        <div>
            {todolist.map((item,index)=>(
                <div className="todo" key={index}>
                <p >{index+1}-{item}</p> <button onClick={()=>{seteditclick(true);setTodo(item);setEditIndex(index)}}> Edit</button>
                <button onClick={()=>onDelete(index)}> Delete</button>
                </div>
            ))}
        </div>
        <input type="text" value={todo} onChange={e=>setTodo(e.target.value)}/>
        <button onClick={editClick ? onEdit : addTodo}>{editClick ? "Edit" : "Add"}</button>
    </div>
)
}
export default Todos